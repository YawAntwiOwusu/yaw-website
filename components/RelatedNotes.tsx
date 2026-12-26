import { Link } from "vessel-react";
import type { Note } from "@/types/note";
import SiteImage from "@/components/SiteImage";

interface RelatedNotesProps {
  notes: Note[];
}

export default function RelatedNotes({ notes }: RelatedNotesProps) {
  if (notes.length === 0) return null;

  return (
    <section className="mt-14 border-t border-line pt-8" aria-labelledby="read-more-heading">
      <h2
        id="read-more-heading"
        className="mb-4 font-mono text-[11px] uppercase tracking-[0.04em] text-subtle"
      >
        More notes
      </h2>
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0">
        {notes.map((note) => (
          <li key={note.slug}>
            <Link
              href={`/${note.slug}`}
              className="block text-inherit no-underline hover:opacity-80"
            >
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-hover">
                <SiteImage
                  src={note.featuredImage}
                  alt=""
                  fill
                  className="object-cover"
                />
              </span>
              <span className="mt-2 block text-sm font-medium leading-[1.45] text-foreground">
                {note.title}
              </span>
              <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.04em] text-subtle">
                {note.category}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
