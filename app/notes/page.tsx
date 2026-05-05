import type { Metadata } from "next";
import Link from "next/link";
import FormattedDate from "@/components/FormattedDate";
import { getAllNotes } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import type { Note } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes",
  description: "Read my collection of notes",
};

async function NoteCard({ note }: { note: Note }) {
  const content = await renderMDX(note.content);
  return (
    <article className="bg-global-text/5 inline-grid rounded-md px-4 py-3">
      <h2 className="title text-base">
        <Link className="cactus-link" href={`/notes/${note.slug}/`}>
          {note.title}
        </Link>
      </h2>
      <FormattedDate
        dateTimeOptions={{
          hour: "2-digit",
          minute: "2-digit",
          year: "2-digit",
          month: "2-digit",
          day: "2-digit",
        }}
        date={note.publishDate}
      />
      <div className="prose prose-sm mt-4 max-w-none line-clamp-6 [&>p:last-of-type]:mb-0">
        {content}
      </div>
    </article>
  );
}

export default function NotesPage() {
  const allNotes = getAllNotes();

  return (
    <section>
      <h1 className="title mb-12 flex items-center gap-3">Notes</h1>
      <ul className="mt-6 space-y-8 text-start">
        {allNotes.map((note) => (
          <li key={note.slug}>
            <NoteCard note={note} />
          </li>
        ))}
      </ul>
    </section>
  );
}
