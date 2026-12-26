import { SITE_URL, absoluteUrl } from "@/lib/site";
import { PERSON_ID } from "@/lib/person";
import type { NoteCategory } from "@/types/note";

interface NoteArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  featuredImagePath: string;
  datePublished: string;
  category: NoteCategory;
}

export default function NoteArticleJsonLd({
  title,
  description,
  url,
  featuredImagePath,
  datePublished,
  category,
}: NoteArticleJsonLdProps) {
  const imageUrl = absoluteUrl(featuredImagePath);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description,
        image: [imageUrl],
        datePublished,
        author: { "@id": PERSON_ID },
        url,
        mainEntityOfPage: url,
        articleSection: category,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Notes",
            item: `${SITE_URL}/notes`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
