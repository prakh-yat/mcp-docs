/**
 * Emits a JSON-LD @graph into the document.
 *
 * Server-rendered inside the page body rather than injected on the client:
 * crawlers that do not execute JavaScript — and most answer-engine fetchers do
 * not — still see it. The payload is built from our own content, so the only
 * escaping hazard is a literal `</script>` inside a string, which is what the
 * replace guards against.
 */
export function JsonLd({ json }: { json: string }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
