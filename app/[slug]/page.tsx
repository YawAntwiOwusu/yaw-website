import type { LoadContext, PageProps } from "vessel-react";
import { getNoteBySlug, formatDate, getAllNotes } from "@/lib/notes";
import NoteArticleJsonLd from "@/components/NoteArticleJsonLd";
import NoteTemplate from "@/components/NoteTemplate";
import RelatedNotes from "@/components/RelatedNotes";
import PersonalShell from "@/components/PersonalShell";
import SeoTags from "@/components/SeoTags";
import { SITE_URL, absoluteUrl, noteMetaDescription } from "@/lib/site";
import { notFound } from "@/lib/http";

export function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

function getReadTimeMinutes(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function load({ params }: LoadContext<"slug">) {
  const note = getNoteBySlug(params.slug);
  if (!note) notFound();

  const otherNotes = getAllNotes()
    .filter((n) => n.slug !== note.slug)
    .slice(0, 4);

  return {
    note,
    formattedDate: formatDate(note.datePublished),
    readTime: getReadTimeMinutes(note.content),
    otherNotes,
    shareUrl: `${SITE_URL}/${note.slug}`,
    shareSummary: noteMetaDescription(note),
    featuredImageUrl: absoluteUrl(note.featuredImage),
  };
}

export default function NoteArticlePage({ data }: PageProps<typeof load>) {
  const { note } = data;

  return (
    <>
      <SeoTags
        title={`${note.title} | Notes`}
        description={data.shareSummary}
        url={data.shareUrl}
        image={data.featuredImageUrl}
        type="article"
        publishedTime={note.datePublished}
        canonical={data.shareUrl}
      />
      <NoteArticleJsonLd
        title={note.title}
        description={data.shareSummary}
        url={data.shareUrl}
        featuredImagePath={note.featuredImage}
        datePublished={note.datePublished}
        category={note.category}
      />
      <PersonalShell>
        <div className="page-container">
          <NoteTemplate
            title={note.title}
            category={note.category}
            datePublished={data.formattedDate}
            content={note.content}
            featuredImage={note.featuredImage}
            author={note.author}
            readTimeMinutes={data.readTime}
            shareUrl={data.shareUrl}
            shareSummary={data.shareSummary}
          />
          {data.otherNotes.length > 0 && <RelatedNotes notes={data.otherNotes} />}
        </div>
      </PersonalShell>
    </>
  );
}
