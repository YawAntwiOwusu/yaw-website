import type { NoteListItem } from "@/types/note";
import WritingIndex from "./WritingIndex";

interface NotesBrowseProps {
  items: NoteListItem[];
}

export default function NotesBrowse({ items }: NotesBrowseProps) {
  return <WritingIndex items={items} />;
}
