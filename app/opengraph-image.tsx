import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/components/og-card";
import { CONNECTOR_COUNT_LABEL } from "@/lib/seo";

/**
 * Default social card for any route that does not generate its own.
 * File-convention based, so Next emits both og:image and twitter:image with the
 * right absolute URL and content hash.
 */
export const alt = `Awwtomation Docs: connect ${CONNECTOR_COUNT_LABEL} business tools to any MCP client`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Documentation"
        title="Give your AI clients your business tools."
        subtitle={`One hosted MCP URL exposes ${CONNECTOR_COUNT_LABEL} SaaS tools to Claude, ChatGPT, Codex and OpenCode.`}
      />
    ),
    size
  );
}
