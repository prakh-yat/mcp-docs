#!/usr/bin/env node
/**
 * Sync the connector catalogue from the Awwtomation app (mcp-app) into lib/connectors.json.
 *
 * Parses each lib/providers/<name>/index.ts ProviderDescriptor and pulls out the
 * connect flow the product actually renders: field labels, help text, OAuth
 * scopes, callback paths and permission checklists. Docs pages read this file,
 * so re-running it after a connector changes keeps the docs in step with the app.
 *
 *   node scripts/sync-connectors.mjs [--app /path/to/awwtomation]
 *
 * Notes on the parsing approach: this reads TypeScript as text rather than
 * loading it, because the descriptors import Prisma and the rest of the app.
 * The scanners below are comment- and string-aware, which matters — several
 * descriptors carry apostrophes inside comments and `[` inside type
 * annotations, both of which defeat a naive matcher.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { balanced } from './balanced.mjs';

const argv = process.argv.slice(2);
const SRC = argv.includes('--app')
  ? argv[argv.indexOf('--app') + 1]
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../mcp-app');
const DOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.join(SRC, 'lib/providers');

/**
 * Strip line and block comments, string-aware, so an apostrophe in a comment
 * ("Airtable's own answer") cannot open a phantom string in the scanners below.
 */
function stripComments(t) {
  let out = '', q = null;
  for (let i = 0; i < t.length; i++) {
    const c = t[i], n = t[i + 1];
    if (q) { out += c; if (c === '\\') { out += n ?? ''; i++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; out += c; continue; }
    if (c === '/' && n === '/') { while (i < t.length && t[i] !== '\n') i++; out += '\n'; continue; }
    if (c === '/' && n === '*') { i += 2; while (i < t.length && !(t[i] === '*' && t[i + 1] === '/')) i++; i++; continue; }
    // A regex literal (`.replace(/^["'`]+/, "")`) can hold quote characters
    // that would otherwise open a phantom string and desync everything after.
    if (c === '/' && regexCanStart(out)) {
      let cls = false;
      out += c;
      for (i++; i < t.length && t[i] !== '\n'; i++) {
        const r = t[i];
        out += r;
        if (r === '\\') { out += t[i + 1] ?? ''; i++; continue; }
        if (r === '[') cls = true;
        else if (r === ']') cls = false;
        else if (r === '/' && !cls) break;
      }
      continue;
    }
    out += c;
  }
  return out;
}
/** True when a `/` at this point starts a regex literal rather than dividing. */
function regexCanStart(before) {
  let j = before.length - 1;
  while (j >= 0 && /\s/.test(before[j])) j--;
  if (j < 0) return true;
  if ('(,=:[!&|?{};+-*%<>~^'.includes(before[j])) return true;
  return /\b(return|typeof|case|in|of|new|delete|void|throw)$/.test(before.slice(Math.max(0, j - 10), j + 1));
}
const fileCache = new Map();
function readSrc(f) {
  if (!fileCache.has(f)) fileCache.set(f, stripComments(readFileSync(f, 'utf8')));
  return fileCache.get(f);
}

function str(src, key) {
  // "key: <string literal>" possibly wrapped onto the next line
  const re = new RegExp(`(?:^|[\\s{,])${key}:\\s*(?:\\n\\s*)?(?:"((?:[^"\\\\]|\\\\.)*)"|'((?:[^'\\\\]|\\\\.)*)')`);
  const m = src.match(re);
  if (!m) return null;
  return (m[1] ?? m[2]).replace(/\\"/g,'"').replace(/\\'/g,"'").replace(/\\n/g,'\n');
}
function bool(src, key) {
  const m = src.match(new RegExp(`(?:^|[\\s{,])${key}:\\s*(true|false)`));
  return m ? m[1] === 'true' : undefined;
}

// split a JS array-literal body into top-level object chunks
function objects(arrBody) {
  const out = []; let d = 0, start = -1, inStr = null;
  for (let i = 0; i < arrBody.length; i++) {
    const c = arrBody[i];
    if (inStr) { if (c === '\\') { i++; continue; } if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '{') { if (d === 0) start = i; d++; }
    else if (c === '}') { d--; if (d === 0 && start >= 0) { out.push(arrBody.slice(start, i+1)); start = -1; } }
  }
  return out;
}

function parseScopeList(body) {
  return body.split(/[,\n]/).map(x=>x.trim().replace(/^["'`]|["'`],?$/g,''))
    .filter(x=>x && !x.startsWith('//') && !x.startsWith('/*') && !x.startsWith('*'));
}
/** Every .ts file the provider could have defined a constant in. */
function candidateFiles(dir) {
  const files = [];
  try {
    for (const f of readdirSync(path.join(ROOT, dir))) if (f.endsWith('.ts')) files.push(path.join(ROOT, dir, f));
  } catch {}
  try {
    for (const f of readdirSync(ROOT)) if (f.endsWith('.ts')) files.push(path.join(ROOT, f));
  } catch {}
  return files;
}
/** Resolve `const NAME = "literal"` reachable from this provider. */
function resolveConstString(dir, name, depth = 0) {
  if (depth > 3) return null;
  for (const f of candidateFiles(dir)) {
    let t; try { t = readSrc(f); } catch { continue; }
    const m = new RegExp(`\\b${name}\\s*(?::[^=]+)?=\\s*(["'\`])`).exec(t);
    if (!m) continue;
    // Read the literal to its matching quote, so an apostrophe inside a
    // double-quoted string ("Figma's") does not cut the value short.
    const q = m[1];
    let v = '';
    for (let i = m.index + m[0].length; i < t.length; i++) {
      const c = t[i];
      if (c === '\\') { v += t[i + 1] ?? ''; i++; continue; }
      if (c === q) {
        // A template literal may splice other constants: `${OTHER}`.
        return q === '`'
          ? v.replace(
              /\$\{\s*([A-Z][A-Z0-9_]*)(?:\.replace\(\s*"([^"]*)"\s*,\s*"([^"]*)"\s*\))?\s*\}/g,
              (all, n, from, to) => {
                const r = resolveConstString(dir, n, depth + 1);
                return r == null ? all : from != null ? r.replace(from, to) : r;
              }
            )
          : v;
      }
      v += c;
    }
  }
  return null;
}
/** Resolve a `type: "scopes"` field's options constant into {value,label,help,group,default}[]. */
function resolveScopeOptions(dir, name) {
  for (const f of candidateFiles(dir)) {
    let t; try { t = readSrc(f); } catch { continue; }
    const i = t.search(new RegExp(`${name}\\s*(?::[^=]+)?=\\s*\\[`));
    if (i < 0) continue;
    // Skip the type annotation: `NAME: ProviderConnectFieldOption[] = [` has a
    // `[` before the assignment, so anchor on the `=` first.
    const open = t.indexOf('[', t.indexOf('=', i));
    let d = 0, end = -1, q = null;
    for (let j = open; j < t.length; j++) {
      const c = t[j];
      if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (c === '[') d++; else if (c === ']') { d--; if (d === 0) { end = j; break; } }
    }
    if (end < 0) continue;
    return objects(t.slice(open + 1, end)).map(o => ({
      value: str(o, 'value'), label: str(o, 'label'), help: str(o, 'help'),
      group: str(o, 'group'), default: bool(o, 'default')
    })).filter(o => o.value);
  }
  return null;
}
/** Find `const NAME = [ ... ]` in any .ts file under the provider's directory. */
function resolveConstArray(dir, name, seen = new Set()) {
  if (seen.has(name)) return null; seen.add(name);
  for (const f of candidateFiles(dir)) {
    let t; try { t = readSrc(f); } catch { continue; }
    const i = t.search(new RegExp(`(?:const|let)\\s+${name}\\s*(?::[^=]+)?=`));
    if (i < 0) continue;
    const rest = t.slice(t.indexOf('=', i) + 1);
    const open = rest.indexOf('[');
    if (open < 0 || open > 40) continue;
    const arr = bracket(rest, open);
    if (!arr) continue;
    return scopeArray(dir, arr.slice(1, -1), seen);
  }
  return null;
}
/** A `[...]` body of scope strings, following `...CONST` spreads. */
function scopeArray(dir, body, seen = new Set()) {
  const out = [];
  for (const m of body.matchAll(/\.\.\.\s*([A-Z][A-Z0-9_]*)|["'`]([^"'`]+)["'`]/g)) {
    if (m[1]) out.push(...(resolveConstArray(dir, m[1], seen) ?? []));
    else out.push(m[2]);
  }
  return [...new Set(out)];
}
/** Text from `[` at `open` to its matching `]`, string-aware. */
function bracket(t, open) {
  let d = 0, q = null;
  for (let j = open; j < t.length; j++) {
    const c = t[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '[') d++; else if (c === ']') { d--; if (d === 0) return t.slice(open, j + 1); }
  }
  return null;
}
/** A string value: a literal, or a `CONST` resolved from the provider's files. */
function strOrConst(dir, src, key) {
  const v = str(src, key);
  if (v) return v;
  const m = src && src.match(new RegExp(`(?:^|[\\s{,])${key}:\\s*([A-Z][A-Z0-9_]*)\\b`));
  return m ? resolveConstString(dir, m[1]) : null;
}
/** Resolve `const NAME(: Type)? = { ... }` reachable from this provider. */
function resolveConstObject(dir, name) {
  for (const f of candidateFiles(dir)) {
    let t; try { t = readSrc(f); } catch { continue; }
    const i = t.search(new RegExp(`(?:const|let)\\s+${name}\\s*(?::[^=]+)?=\\s*\\{`));
    if (i < 0) continue;
    const obj = balanced(t, t.indexOf('{', t.indexOf('=', i)));
    if (obj) return obj;
  }
  return null;
}
/**
 * The entries of a `fields: [...]` array: inline objects, plus entries that
 * name a shared constant (`[TOKEN_FIELD]`). An inline object that spreads a
 * constant (`{ ...TOKEN_FIELD, label: "..." }`) keeps its own keys first.
 */
function fieldObjects(dir, arrBody) {
  const out = []; let depth = 0, start = 0, q = null;
  const parts = [];
  for (let i = 0; i < arrBody.length; i++) {
    const c = arrBody[i];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{' || c === '[' || c === '(') depth++;
    else if (c === '}' || c === ']' || c === ')') depth--;
    else if (c === ',' && depth === 0) { parts.push(arrBody.slice(start, i)); start = i + 1; }
  }
  parts.push(arrBody.slice(start));
  for (let part of parts) {
    part = part.replace(/^(\s*\/\/[^\n]*\n)+/g, '').trim();
    if (!part) continue;
    if (part.startsWith('{')) {
      const spread = part.match(/\.\.\.([A-Z][A-Z0-9_]*)/);
      const base = spread ? resolveConstObject(dir, spread[1]) : null;
      out.push(base ? part.slice(0, -1) + ',' + base.slice(1) : part);
    } else {
      const id = part.match(/^([A-Z][A-Z0-9_]*)$/);
      const obj = id ? resolveConstObject(dir, id[1]) : null;
      if (obj) out.push(obj);
    }
  }
  return out;
}
const dirs = readdirSync(ROOT).filter(d => { try { return statSync(path.join(ROOT,d)).isDirectory(); } catch { return false; }});
const out = [];

for (const d of dirs) {
  let src; try { src = readSrc(path.join(ROOT, d, 'index.ts')); } catch { continue; }
  // Two shapes: `xDescriptor = { ... }`, or (connectors that can sign in through
  // Awwtomation's own app) `function buildXDescriptor(mode) { return { ... } }`.
  let body = null, builder = false;
  const di = src.search(/Descriptor(?::\s*ProviderDescriptor)?\s*=\s*\{/);
  if (di >= 0) body = balanced(src, src.indexOf('{', di));
  else {
    const bi = src.search(/function build\w*Descriptor\s*\(/);
    if (bi >= 0) {
      const fn = balanced(src, src.indexOf('{', src.indexOf(')', bi)));
      const ri = fn ? fn.search(/return\s*\{/) : -1;
      if (ri >= 0) { body = balanced(fn, fn.indexOf('{', ri)); builder = true; }
    }
  }
  if (!body) continue;

  // `authKind: mode.oneClick ? "oauth" : "credentials"`: document the
  // bring-your-own branch, which is the one that needs a tutorial.
  const ternary = (key) => {
    const m = body.match(new RegExp(`(?:^|[\\s{,])${key}:\\s*[\\w.]+\\s*\\?\\s*["']?([\\w-]+)["']?\\s*:\\s*["']?([\\w-]+)["']?`));
    return m ? m[2] : null;
  };
  const constOrLiteral = (key) => {
    const v = str(body, key);
    if (v) return v;
    const m = body.match(new RegExp(`(?:^|[\\s{,])${key}:\\s*([A-Z][A-Z0-9_]*)\\b`));
    return m ? resolveConstString(d, m[1]) : null;
  };
  const rec = {
    slug: constOrLiteral('slug'), id: constOrLiteral('id'), displayName: constOrLiteral('displayName'),
    toolPrefix: constOrLiteral('toolPrefix'), authKind: str(body,'authKind') ?? ternary('authKind'), dir: d
  };
  if (!rec.slug) continue;
  if (builder && /oneClick/.test(body)) rec.oneClick = true;

  let cf = null;
  const cfi = body.search(/(?:^|[\s{,])connectFlow:/);
  if (cfi >= 0) {
    const after = body.slice(body.indexOf('connectFlow:', cfi) + 'connectFlow:'.length);
    const flowRef = after.match(/^\s*(?:[\w.]+\s*\?\s*[A-Z][A-Z0-9_]*\s*:\s*)?([A-Z][A-Z0-9_]*)\b/);
    if (/^\s*\{/.test(after)) cf = balanced(body, body.indexOf('{', cfi));
    else if (flowRef) cf = resolveConstObject(d, flowRef[1]);
  }
  if (cf) {
    rec.intro = strOrConst(d, cf, 'intro');
    rec.docsUrl = strOrConst(d, cf, 'docsUrl');
    rec.connectButtonLabel = strOrConst(d, cf, 'connectButtonLabel');
    // A connect with nothing to register (Helium 10's built-in client) hides the box.
    if (/(?:^|[\s{,])hideCallbackUrl:\s*true\b/.test(cf)) rec.hideCallbackUrl = true;
    // redirect { path,label,help }
    const ri = cf.search(/(?:^|[\s{,])redirect:\s*\{/);
    if (ri >= 0) {
      const r = balanced(cf, cf.indexOf('{', ri));
      let rpath = str(r, 'path');
      if (!rpath) {
        const idm = r.match(/path:\s*([A-Z][A-Z0-9_]*)/);
        if (idm) rpath = resolveConstString(d, idm[1]);
      }
      rec.redirect = { label: str(r,'label'), help: str(r,'help'), path: rpath };
    }
    // fields[]
    const fi = cf.search(/(?:^|[\s{,])fields:/);
    const fieldsConst = fi >= 0 && cf.slice(fi).match(/^[\s{,]?fields:\s*([A-Z][A-Z0-9_]*)\b/);
    if (fieldsConst) {
      for (const f of candidateFiles(d)) {
        const t = readSrc(f);
        const i = t.search(new RegExp(`(?:const|let)\\s+${fieldsConst[1]}\\s*(?::[^=]+)?=\\s*\\[`));
        if (i < 0) continue;
        const arr = bracket(t, t.indexOf('[', t.indexOf('=', i)));
        if (arr) { rec.fields = fieldObjects(d, arr.slice(1, -1)).map(o => ({
          key: str(o,'key'), label: strOrConst(d,o,'label'), type: str(o,'type'),
          placeholder: strOrConst(d,o,'placeholder'), help: strOrConst(d,o,'help'),
          required: bool(o,'required'), value: str(o,'value'),
          options: str(o,'type') === 'scopes'
            ? (() => { const m = o.match(/options:\s*([A-Z][A-Z0-9_]*)/); return m ? resolveScopeOptions(d, m[1]) : undefined; })()
            : undefined
        })).filter(f => f.key); break; }
      }
    } else if (fi >= 0) {
      const open = cf.indexOf('[', fi);
      let d2=0, end=-1, inStr=null;
      for (let i=open;i<cf.length;i++){const c=cf[i];
        if(inStr){if(c==='\\'){i++;continue}if(c===inStr)inStr=null;continue}
        if(c==='"'||c==="'"||c==='`'){inStr=c;continue}
        if(c==='[')d2++; else if(c===']'){d2--;if(d2===0){end=i;break}}}
      if (end>0) {
        rec.fields = fieldObjects(d, cf.slice(open+1,end)).map(o => ({
          key: str(o,'key'), label: strOrConst(d,o,'label'), type: str(o,'type'),
          placeholder: strOrConst(d,o,'placeholder'), help: strOrConst(d,o,'help'),
          required: bool(o,'required'), value: str(o,'value'),
          // A `scopes` field renders a permission checklist; its options live in
          // a shared constant, so resolve it for the docs' permission table.
          options: str(o,'type') === 'scopes'
            ? (() => { const m = o.match(/options:\s*([A-Z][A-Z0-9_]*)/); return m ? resolveScopeOptions(d, m[1]) : undefined; })()
            : undefined
        })).filter(f => f.key);
      }
    }
  }
  let oa = null;
  const oi = body.search(/(?:^|\n)\s{2,4}oauth:\s*\{/);
  if (oi >= 0) oa = balanced(body, body.indexOf('{', oi));
  else {
    const om = body.match(/(?:^|\n)\s{2,4}oauth:\s*([A-Z][A-Z0-9_]*)\s*[,\n]/);
    if (om) oa = resolveConstObject(d, om[1]);
  }
  if (oa) {
    const si = oa.search(/(?:^|[\s{,])scopes:\s*\[/);
    if (si >= 0) {
      const arr = bracket(oa, oa.indexOf('[', si));
      if (arr) rec.scopes = scopeArray(d, arr.slice(1, -1));
    } else {
      // scopes reference a constant, e.g. `scopes: REDDIT_SCOPES`.
      const idm = oa.match(/(?:^|[\s{,])scopes:\s*([A-Z][A-Z0-9_]*)/);
      if (idm) rec.scopes = resolveConstArray(d, idm[1]);
    }
    rec.callbackPath = str(oa, 'callbackPath');
    if (!rec.callbackPath) {
      const idm = oa.match(/callbackPath:\s*([A-Z][A-Z0-9_]*)/);
      if (idm) rec.callbackPath = resolveConstString(d, idm[1]);
    }
  }
  rec.hasAccountPicker = /(?:^|\n)\s{2,4}accountDiscovery:/.test(body);
  if (rec.hasAccountPicker) {
    const nm = body.match(/accountDiscovery:[\s\S]{0,400}?noun:\s*\{\s*singular:\s*["']([^"']+)["'],\s*plural:\s*["']([^"']+)["']/);
    // Some descriptors keep the discovery object in its own constant.
    const nm2 = nm ?? src.match(/noun:\s*\{\s*singular:\s*["']([^"']+)["'],\s*plural:\s*["']([^"']+)["']/);
    if (nm2) rec.accountNoun = { singular: nm2[1], plural: nm2[2] };
  }

  // Eight connectors (the Meta / LinkedIn / TikTok / Pinterest families) build
  // their fields from a function instead of a literal, because Awwtomation can ship a
  // platform-owned OAuth app for them. When one is configured the user gets a
  // one-click authorize; otherwise they must register their own app. Capture the
  // bring-your-own branch — that's the path that needs a tutorial — and flag the
  // one-click mode so the page can document both.
  if (!rec.fields?.length) {
    const fnIdx = src.search(/function connectFields\(\)/);
    if (fnIdx >= 0) {
      const fnBody = balanced(src, src.indexOf('{', fnIdx));
      if (fnBody) {
        rec.platformManaged = /hasPlatformClient|has[A-Za-z]+PlatformClient/.test(fnBody);
        // last `return [ ... ]` = the bring-your-own-app branch
        const rets = [...fnBody.matchAll(/return\s*\[/g)];
        if (rets.length) {
          const open = fnBody.indexOf('[', rets[rets.length-1].index);
          let dd=0,end=-1,q=null;
          for(let i=open;i<fnBody.length;i++){const c=fnBody[i];
            if(q){if(c==='\\'){i++;continue}if(c===q)q=null;continue}
            if(c==='"'||c==="'"||c==='`'){q=c;continue}
            if(c==='[')dd++;else if(c===']'){dd--;if(dd===0){end=i;break}}}
          if(end>0) rec.fields = objects(fnBody.slice(open+1,end)).map(o=>({
            key:str(o,'key'),label:str(o,'label'),type:str(o,'type'),
            placeholder:str(o,'placeholder'),help:strOrConst(d,o,'help'),
            required:bool(o,'required'),value:str(o,'value')})).filter(f=>f.key);
        }
      }
    }
    const introIdx = src.search(/function connectIntro\(\)/);
    if (introIdx >= 0 && !rec.intro) {
      const ib = balanced(src, src.indexOf('{', introIdx));
      const rets = ib && [...ib.matchAll(/return\s*(?:\n\s*)?["'`]/g)];
      if (rets?.length) {
        const q = ib[ib.indexOf(rets[rets.length-1][0]) + rets[rets.length-1][0].length - 1];
        const st = ib.indexOf(rets[rets.length-1][0]) + rets[rets.length-1][0].length;
        let v=''; for(let i=st;i<ib.length;i++){if(ib[i]==='\\'){v+=ib[i+1];i++;continue}if(ib[i]===q)break;v+=ib[i];}
        rec.intro = v.replace(/\s+/g,' ').trim();
      }
    }
  }
  out.push(rec);
}

// merge marketplace descriptions
const mk = readFileSync(path.join(SRC,'lib/marketplace/connectors.ts'),'utf8');
const metaStart = mk.indexOf('export const CONNECTOR_META');
const metaEq = mk.indexOf('= {', metaStart);
const metaBody = balanced(mk, mk.indexOf('{', metaEq));
const meta = {};
{
  const inner = metaBody.slice(1,-1);
  const re = /(?:^|\n)\s{2}(?:"([^"]+)"|([a-zA-Z0-9_]+)):\s*\{/g;
  let m;
  while ((m = re.exec(inner))) {
    const key = m[1] ?? m[2];
    const obj = balanced(inner, inner.indexOf('{', m.index + m[0].length - 1));
    if (obj) meta[key] = { name: str(obj,'name'), description: str(obj,'description'), available: bool(obj,'available') };
  }
}

// logo files
const logoDir = path.join(SRC,'public/connections');
const logos = {};
for (const f of readdirSync(logoDir)) {
  if (f.startsWith('.')) continue;
  const ext = path.extname(f);
  if (ext && /\.(png|jpe?g|webp|svg|gif)$/i.test(ext)) logos[f.slice(0, -ext.length).toLowerCase()] = f;
  else if (!ext) logos[f.toLowerCase()] = f; // extensionless image, e.g. `quickbooks`
}

for (const r of out) {
  const m = meta[r.slug];
  if (m) { r.tagline = m.description; r.available = m.available; if (m.name) r.marketName = m.name; }
  r.logo = logos[r.slug] ?? null;
}

/**
 * One-click sign-in through Awwtomation's own vendor app. Whether it is live is
 * decided by environment variables at runtime, so the docs cannot know; what
 * they can know is which connectors are planned for it (and so show either
 * "One click, no setup" or "Coming soon: one-click" in the form) and the
 * vendor the Connect button names. Both come from lib/providers/platform-app.ts.
 */
const PLANNED_ONE_CLICK = new Map();
{
  const pa = readFileSync(path.join(SRC, 'lib/providers/platform-app.ts'), 'utf8');
  const fam = new Map();
  const famStart = pa.indexOf('export const PLATFORM_FAMILIES');
  const famBody = famStart >= 0 ? balanced(pa, pa.indexOf('{', pa.indexOf('=', famStart))) : '';
  for (const m of famBody.matchAll(/(?:^|\n)\s{2}["']?([\w-]+)["']?:\s*\{\s*vendor:\s*["']([^"']+)["']/g)) fam.set(m[1], m[2]);
  const listStart = pa.indexOf('export const PLANNED_ONE_CLICK_CONNECTORS');
  const listBody = listStart >= 0 ? pa.slice(listStart, pa.indexOf('];', listStart)) : '';
  for (const m of listBody.matchAll(/slug:\s*["']([\w-]+)["'],\s*family:\s*["']([\w-]+)["']/g)) {
    PLANNED_ONE_CLICK.set(m[1], { family: m[2], vendor: fam.get(m[2]) ?? null });
  }
  console.log(`one-click planned: ${PLANNED_ONE_CLICK.size} (${[...PLANNED_ONE_CLICK.values()].filter((v) => !v.vendor).length} without a vendor name)`);
}

// Normalise into the shape lib/connectors.ts consumes, sorted for stable diffs.
const clean = out.map((r) => ({
  slug: r.slug, id: r.id, name: r.marketName || r.displayName, displayName: r.displayName,
  toolPrefix: r.toolPrefix, authKind: r.authKind,
  // QuickBooks ships without a file extension in the app; the docs copy adds one.
  logo: r.logo === 'quickbooks' ? 'quickbooks.png' : r.logo,
  tagline: r.tagline || null, intro: r.intro || null, docsUrl: r.docsUrl || null,
  connectButtonLabel: r.connectButtonLabel || null, redirect: r.redirect || null,
  callbackPath: r.callbackPath || null, scopes: r.scopes || null,
  ...(r.hideCallbackUrl ? { hideCallbackUrl: true } : {}),
  ...(r.oneClick ? { oneClick: true } : {}),
  fields: (r.fields || []).map((f) => ({
    key: f.key, label: f.label, type: f.type, placeholder: f.placeholder || null,
    help: f.help || null, required: !!f.required, value: f.value || null,
    options: f.options || null
  })),
  hasAccountPicker: !!r.hasAccountPicker, platformManaged: !!r.platformManaged,
  ...(r.accountNoun ? { accountNoun: r.accountNoun } : {}),
  ...(PLANNED_ONE_CLICK.has(r.slug) ? { oneClickVia: PLANNED_ONE_CLICK.get(r.slug) } : {})
})).sort((a, b) => a.name.localeCompare(b.name));

/**
 * Gap filling. The app's descriptors keep moving values into shared constants
 * and builder functions, and a text scanner will always miss some of them. A
 * value the scanner could not read this time keeps the value of the last sync
 * rather than vanishing from the docs: an empty scope list or a missing field
 * is far more likely a missed parse than a real removal. Connectors whose
 * descriptor is a one-click builder were redesigned, so their fields are taken
 * as parsed whenever any were found.
 */
const prevPath = path.join(DOCS, 'lib/connectors.json');
let prev = [];
try { prev = JSON.parse(readFileSync(prevPath, 'utf8')); } catch {}
const prevBySlug = new Map(prev.map((c) => [c.slug, c]));
const filled = [];
for (const c of clean) {
  const p = prevBySlug.get(c.slug);
  if (!p) continue;
  const took = [];
  for (const k of ['intro', 'docsUrl', 'callbackPath', 'connectButtonLabel', 'redirect']) {
    if (!c[k] && p[k]) { c[k] = p[k]; took.push(k); }
  }
  if (!c.scopes?.length && p.scopes?.length) { c.scopes = p.scopes; took.push('scopes'); }
  if (!c.oneClick || !c.fields.length) {
    const have = new Set(c.fields.map((f) => f.key));
    const missing = p.fields.filter((f) => !have.has(f.key));
    if (missing.length) {
      const order = new Map(p.fields.map((f, i) => [f.key, i]));
      c.fields = [...c.fields, ...missing].sort((a, b) => (order.get(a.key) ?? 99) - (order.get(b.key) ?? 99));
      took.push(`fields(${missing.map((f) => f.key).join(',')})`);
    }
  }
  // Field by field: a property the scanner could not read this time (a help
  // text built from a constant, an options list behind a spread) keeps the
  // value the last sync read, rather than vanishing from the page.
  const prevField = new Map(p.fields.map((f) => [f.key, f]));
  for (const f of c.fields) {
    const pf = prevField.get(f.key);
    if (!pf) continue;
    for (const k of ['label', 'placeholder', 'help', 'value', 'options']) {
      if ((f[k] == null || (Array.isArray(f[k]) && !f[k].length)) && pf[k] != null) {
        f[k] = pf[k];
        took.push(`${f.key}.${k}`);
      }
    }
  }
  if (c.callbackPath && c.authKind !== 'oauth' && p.authKind === 'oauth') { c.authKind = 'oauth'; took.push('authKind'); }
  if (took.length) filled.push(`${c.slug}: ${took.join(' ')}`);
}
// A connector the scanner lost entirely stays documented until the app drops its directory.
const seen = new Set(clean.map((c) => c.slug));
for (const p of prev) {
  if (!seen.has(p.slug) && existsSync(path.join(ROOT, p.dir ?? p.slug))) { clean.push(p); filled.push(`${p.slug}: kept whole`); }
  else if (!seen.has(p.slug)) {
    const dirGuess = readdirSync(ROOT).find((d) => d === p.slug || d.replace(/-/g, '') === p.slug.replace(/-/g, ''));
    if (dirGuess) { clean.push(p); filled.push(`${p.slug}: kept whole`); }
    else console.log('dropped (no longer in the app):', p.slug);
  }
}
clean.sort((a, b) => a.name.localeCompare(b.name));
if (filled.length) console.log(`kept from the last sync (${filled.length}):\n  ` + filled.join('\n  '));

// House style for the docs: no spaced em dashes in prose. A pair inside one
// sentence reads as commas, a single one as a semicolon.
const undash = (text) =>
  text
    .replace(/[^.!?"]*?\s\u2014\s[^.!?"]*/g, (sentence) =>
      (sentence.match(/\s\u2014\s/g) || []).length >= 2
        ? sentence.replace(/\s\u2014\s/g, ', ')
        : sentence.replace(/\s\u2014\s/, '; ')
    )
    .replace(/\u2014/g, '-');
writeFileSync(prevPath, undash(JSON.stringify(clean, null, 2)) + '\n');
console.log('connectors:', out.length);
console.log('with tagline:', out.filter(r=>r.tagline).length);
console.log('with logo:', out.filter(r=>r.logo).length);
console.log('missing logo:', out.filter(r=>!r.logo).map(r=>r.slug).join(', ')||'none');
console.log('with fields:', out.filter(r=>r.fields?.length).length);
console.log('oauth w/ scopes:', out.filter(r=>r.scopes?.length).length);
console.log('meta keys:', Object.keys(meta).length);
