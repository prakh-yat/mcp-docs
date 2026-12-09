import * as React from "react";
import {
  Screen,
  ScreenSidebar,
  ScreenBody,
  ScreenTopbar,
  Panel,
  Banner,
  KV,
  Empty,
  Btn,
  Field,
  Check,
  Table,
  Modal,
  Mark,
  Toolbar,
  type NavItem,
  type Cell,
  type Tone
} from "@/components/mock/screen";

/**
 * Renders a console mockup from the structured spec produced during research,
 * so all 126 integration pages draw their screens through one code path. A
 * hand-composed <Screen> is still available in MDX when a console needs
 * something this vocabulary cannot express.
 */

type Button = { label: string; primary?: boolean; mark?: boolean; danger?: boolean; icon?: string };
type FieldSpec = {
  label?: string;
  value?: string;
  placeholder?: string;
  hint?: string;
  mono?: boolean;
};
type CheckSpec = { label: string; checked?: boolean; hint?: string };

export type Element =
  | { kind: "toolbar"; buttons: Button[] }
  | { kind: "table"; head: string[]; rows: Cell[][] }
  | {
      kind: "panel";
      title?: string;
      note?: string;
      fields?: FieldSpec[];
      checks?: CheckSpec[];
      buttons?: Button[];
    }
  | {
      kind: "modal";
      title?: string;
      fields?: FieldSpec[];
      checks?: CheckSpec[];
      buttons?: Button[];
    }
  | { kind: "banner"; tone?: Tone; text: string }
  | { kind: "kv"; title?: string; rows: [string, string][] }
  | { kind: "empty"; text: string; hint?: string }
  | { kind: "note"; text: string };

export type ConsoleSpec = {
  name: string;
  theme?: "light" | "dark";
  brand?: string;
  sidebarDark?: boolean;
  nav?: (string | NavItem)[];
  topbar?: {
    search?: boolean;
    searchPlaceholder?: string;
    account?: string;
    actions?: string[];
  };
};

export type ScreenSpec = {
  url?: string;
  sidebarActive?: string;
  breadcrumb?: string;
  bodyTitle?: string;
  bodySubtitle?: string;
  tabs?: { items: string[]; active?: string };
  elements?: Element[];
};

function renderButtons(buttons?: Button[]) {
  if (!buttons?.length) return null;
  return buttons.map((b, i) => {
    const btn = (
      <Btn key={i} primary={b.primary} danger={b.danger} icon={b.icon}>
        {b.label}
      </Btn>
    );
    return b.mark ? <Mark key={i}>{btn}</Mark> : btn;
  });
}

function renderElement(el: Element, i: number) {
  switch (el.kind) {
    case "toolbar":
      return <Toolbar key={i}>{renderButtons(el.buttons)}</Toolbar>;

    case "banner":
      return (
        <Banner key={i} tone={el.tone}>
          {el.text}
        </Banner>
      );

    case "kv":
      return <KV key={i} title={el.title} rows={el.rows} />;

    case "empty":
      return <Empty key={i} text={el.text} hint={el.hint} />;

    case "table":
      return (
        <div key={i} className="mb-2.5">
          <Table head={el.head} rows={el.rows} />
        </div>
      );

    case "panel":
      return (
        <Panel key={i} title={el.title} note={el.note}>
          {el.fields?.map((f, j) => (
            <Field
              key={`f${j}`}
              label={f.label}
              value={f.value}
              placeholder={f.placeholder}
              hint={f.hint}
              mono={f.mono}
            />
          ))}
          {el.checks?.length ? (
            <div className="mt-2">
              {el.checks.map((c, j) => (
                <Check key={`c${j}`} label={c.label} checked={c.checked} hint={c.hint} />
              ))}
            </div>
          ) : null}
          {el.buttons?.length ? (
            <div className="mt-3 flex gap-2">{renderButtons(el.buttons)}</div>
          ) : null}
        </Panel>
      );

    case "modal":
      return (
        <Modal key={i} title={el.title} actions={renderButtons(el.buttons)}>
          {el.fields?.map((f, j) => (
            <Field
              key={`f${j}`}
              label={f.label}
              value={f.value}
              placeholder={f.placeholder}
              hint={f.hint}
              mono={f.mono}
            />
          ))}
          {el.checks?.map((c, j) => (
            <Check key={`c${j}`} label={c.label} checked={c.checked} hint={c.hint} />
          ))}
        </Modal>
      );

    case "note":
      return null; // rendered as the caption under the figure instead
    default:
      return null;
  }
}

export function StepScreen({
  console: consoleSpec,
  screen,
  title
}: {
  console: ConsoleSpec;
  screen: ScreenSpec;
  title?: string;
}) {
  const elements = screen.elements ?? [];
  // A modal layers over the whole page, so it renders as a sibling of
  // ScreenBody rather than inside its padded column.
  const modal = elements.find((e) => e.kind === "modal");
  const inBody = elements.filter((e) => e.kind !== "modal" && e.kind !== "note");
  const note = elements.find((e): e is Extract<Element, { kind: "note" }> => e.kind === "note");

  return (
    <>
      <Screen
        url={screen.url}
        theme={consoleSpec.theme ?? "light"}
        brand={consoleSpec.brand ?? "#7c3aed"}
        title={title}
      >
        {consoleSpec.nav?.length ? (
          <ScreenSidebar
            brandName={consoleSpec.name}
            items={consoleSpec.nav}
            active={screen.sidebarActive}
            dark={consoleSpec.sidebarDark}
          />
        ) : null}
        <ScreenBody
          title={screen.bodyTitle}
          subtitle={screen.bodySubtitle}
          breadcrumb={screen.breadcrumb}
          tabs={screen.tabs}
          topbar={
            consoleSpec.topbar ? (
              <ScreenTopbar
                search={consoleSpec.topbar.search}
                searchPlaceholder={consoleSpec.topbar.searchPlaceholder}
                account={consoleSpec.topbar.account}
                actions={consoleSpec.topbar.actions}
              />
            ) : undefined
          }
        >
          {inBody.map(renderElement)}
        </ScreenBody>
        {modal ? renderElement(modal, 999) : null}
      </Screen>
      {note ? (
        <p className="-mt-4 mb-6 text-[13px] text-fd-muted-foreground">{note.text}</p>
      ) : null}
    </>
  );
}
