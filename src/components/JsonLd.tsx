import { buildHomeJsonLd } from "@/lib/seo";

export function JsonLd() {
  const structuredData = buildHomeJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
