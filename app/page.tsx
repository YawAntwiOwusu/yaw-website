import PersonalShell from "@/components/PersonalShell";
import WritingIndex from "@/components/WritingIndex";
import BuildingIndex from "@/components/BuildingIndex";
import SeoTags from "@/components/SeoTags";
import PersonJsonLd from "@/components/PersonJsonLd";
import { getAllNotes } from "@/lib/notes";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_URL,
} from "@/lib/site";
import type { NoteListItem } from "@/types/note";

const TITLE = "Yaw Antwi Owusu";
const DESCRIPTION =
  "Product & commercial operator in Accra. Founder of Printmote (GHS 100k+ year one), product at Daakye Digital, and Build Ambassador (SpaceXSI Community).";

function toListItems(notes: ReturnType<typeof getAllNotes>): NoteListItem[] {
  return notes.map(({ content: _content, ...rest }) => rest);
}

export default function Home() {
  const notes = toListItems(getAllNotes()).slice(0, 7);

  return (
    <>
      <SeoTags
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}/`}
        image={DEFAULT_OG_IMAGE}
        imageWidth={DEFAULT_OG_IMAGE_WIDTH}
        imageHeight={DEFAULT_OG_IMAGE_HEIGHT}
        canonical={`${SITE_URL}/`}
      />
      <PersonJsonLd includeWebsite />
      <PersonalShell>
        <div className="page-container flex flex-col gap-10">
          <section className="flex flex-col gap-2">
            <h1 className="text-lg font-semibold leading-[1.4] tracking-tight text-foreground">
              Product and commercial operator building from Accra.
            </h1>
            <p className="text-sm leading-[1.6] text-muted">
              I founded Printmote in 2025, building growth infrastructure for
              Africa&apos;s print economy, and grew revenue past GHS 100k in year
              one. I also work in product at Daakye Digital and serve as a Build
              Ambassador in the SpaceXSI Community.
            </p>
          </section>

          <section aria-labelledby="notes-heading">
            <h2 id="notes-heading" className="sr-only">
              Notes
            </h2>
            <WritingIndex items={notes} compactTopics />
          </section>

          <BuildingIndex />
        </div>
      </PersonalShell>
    </>
  );
}
