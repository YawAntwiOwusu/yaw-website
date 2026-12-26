import { personJsonLd, websiteJsonLd } from "@/lib/person";

export default function PersonJsonLd({
  includeWebsite = false,
}: {
  includeWebsite?: boolean;
}) {
  const data = includeWebsite
    ? {
        "@context": "https://schema.org",
        "@graph": [personJsonLd, websiteJsonLd],
      }
    : {
        "@context": "https://schema.org",
        ...personJsonLd,
      };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
