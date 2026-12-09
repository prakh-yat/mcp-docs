import { BRAND, CONNECTOR_COUNT_LABEL } from "@/lib/seo";

/**
 * The shared layout for every generated social card.
 *
 * Built as plain elements with inline styles because Satori, the renderer
 * behind ImageResponse, supports a subset of flexbox and no external CSS, so
 * Tailwind classes and the site's tokens are unavailable here. Colours are
 * repeated from global.css rather than imported for that reason.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const PURPLE = "#7b34ce";
const INK = "#0f0f0f";
const YELLOW = "#fff200";
const MUTE = "#5f5f5f";

export function OgCard({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#ffffff",
        padding: "72px 76px",
        fontFamily: "sans-serif"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {/* The brand symbol, path for path from public/brand/symbol.svg. */}
        <svg width="44" height="44" viewBox="0 0 32 32">
          <g transform="translate(6.75 4.3)">
            <path
              d="M10.3223 4.67378C9.7375 3.55467 8.09252 3.5842 7.54963 4.72217L0.150623 20.2316C-0.467955 21.5283 0.935108 22.8605 2.24337 22.2179L8.45763 19.1667C8.68682 19.0543 8.93907 18.9941 9.19546 18.9907C9.45184 18.9872 9.70571 19.0405 9.93802 19.1465L16.3301 22.06C17.6622 22.6672 19.028 21.2826 18.3568 20.0042L10.3223 4.67378Z"
              fill="#C1C1D7"
            />
            <path
              d="M10.3223 1.82246C9.7375 0.703353 8.09252 0.73288 7.54963 1.87085L0.150623 17.3803C-0.467955 18.6769 0.935108 20.0092 2.24337 19.3666L8.45763 16.3154C8.68682 16.203 8.93907 16.1428 9.19546 16.1393C9.45184 16.1358 9.70571 16.1891 9.93802 16.2952L16.3301 19.2087C17.6622 19.8158 19.028 18.4313 18.3568 17.1529L10.3223 1.82246Z"
              fill="#18181B"
            />
          </g>
        </svg>
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            fontSize: 30,
            fontWeight: 800,
            color: INK,
            letterSpacing: "-0.03em"
          }}
        >
          <span>{BRAND}</span>
          <span
            style={{
              display: "flex",
              backgroundColor: YELLOW,
              borderRadius: 8,
              padding: "4px 10px",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.08em",
              marginLeft: 6
            }}
          >
            DOCS
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 21,
            fontWeight: 700,
            color: PURPLE,
            textTransform: "uppercase",
            letterSpacing: "0.09em",
            marginBottom: 22
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 52 ? 62 : 76,
            fontWeight: 800,
            color: INK,
            lineHeight: 1.07,
            letterSpacing: "-0.035em"
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: MUTE,
              lineHeight: 1.4,
              marginTop: 24,
              maxWidth: 940
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 23,
          color: MUTE,
          backgroundColor: "#f5f5f4",
          borderRadius: 999,
          padding: "14px 28px",
          alignSelf: "flex-start"
        }}
      >
        <span>{CONNECTOR_COUNT_LABEL} integrations</span>
        <span style={{ color: "#c8c8c6" }}>·</span>
        <span>One MCP endpoint</span>
        <span style={{ color: "#c8c8c6" }}>·</span>
        <span>docs.awwtomation.com</span>
      </div>
    </div>
  );
}

/** Satori has no text-overflow, so long descriptions are cut here instead. */
export function clamp(value: string | undefined, max: number): string | undefined {
  if (!value) return undefined;
  return value.length <= max ? value : `${value.slice(0, max - 1).trimEnd()}…`;
}
