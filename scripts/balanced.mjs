// Robust-enough JS/TS brace matcher: skips line comments, block comments,
// strings, and template literals (including nested ${ } interpolation).
export function balanced(src, start) {
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    const c = src[i], n = src[i+1];
    if (c === '/' && n === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && n === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i+1] === '/')) i++; i++; continue; }
    if (c === '"' || c === "'") { const q = c; i++; for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue; } if (src[i] === q) break; if (src[i] === '\n') break; } continue; }
    if (c === '`') { i++; let td = 0; for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue; } if (src[i] === '$' && src[i+1] === '{') { td++; i++; continue; } if (src[i] === '}' && td > 0) { td--; continue; } if (src[i] === '`' && td === 0) break; } continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return src.slice(start, i+1); }
  }
  return null;
}
