// Structured data for search engines (see lib/structured-data.ts). Renders
// only a <script type="application/ld+json">, nothing visible.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" escaped so a title can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
