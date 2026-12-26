import { getAllNotes } from "@/lib/notes";
import type { NoteListItem } from "@/types/note";
import WritingIndex from "./WritingIndex";

function toListItems(notes: ReturnType<typeof getAllNotes>): NoteListItem[] {
  return notes.map(({ content: _content, ...rest }) => rest);
}

export default function NotesSection() {
  const notes = getAllNotes();
  const listItems = toListItems(notes);

  return (
    <section
      id="notes"
      className="page-container"
      aria-labelledby="notes-heading"
    >
      <h1
        id="notes-heading"
        className="mb-6 text-lg font-semibold text-foreground"
      >
        Notes
      </h1>
      <WritingIndex items={listItems} />
    </section>
  );
}
