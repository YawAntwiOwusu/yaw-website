import { Link } from "vessel-react";
import type { NoteListItem } from "@/types/note";

interface WritingIndexProps {
  items: NoteListItem[];
  compactTopics?: boolean;
}

function homepageTopic(category: NoteListItem["category"]): string {
  if (category === "Entrepreneurship in Ghana") return "Entrepreneurship";
  if (category === "Personal Life" || category === "Personal Notes") {
    return "Personal";
  }
  if (category === "Product Musings") return "Product";
  return category;
}

function noteYear(datePublished: string): string {
  return datePublished.slice(0, 4);
}

export default function WritingIndex({
  items,
  compactTopics = false,
}: WritingIndexProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-muted">
        No notes published yet. Check back soon.
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-3 border-b border-line pb-2 font-mono text-[11px] uppercase tracking-[0.04em] text-subtle">
        <span>Year</span>
        <span>Notes</span>
        <span>Topic</span>
      </div>
      <ul className="m-0 list-none p-0">
        {items.map((note) => {
          const year = noteYear(note.datePublished);

          return (
            <li key={note.slug} className="border-b border-line">
              <Link
                href={`/${note.slug}`}
                className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-2.5 text-sm no-underline transition-colors hover:bg-hover"
              >
                <span className="font-mono text-xs text-subtle">
                  {year}
                </span>
                <span className="font-medium leading-[1.45] text-foreground">
                  {note.title}
                </span>
                <span className="max-w-[7.5rem] text-right font-mono text-[11px] leading-snug text-subtle sm:max-w-none">
                  {compactTopics ? homepageTopic(note.category) : note.category}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
