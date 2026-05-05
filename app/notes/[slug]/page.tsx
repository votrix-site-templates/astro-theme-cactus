import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FormattedDate from "@/components/FormattedDate";
import { getAllNotes, getNoteBySlug } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const notes = getAllNotes();
  return notes.map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return {};

  return {
    title: note.title,
    description:
      note.description ||
      `Read about my note posted on: ${note.publishDate.toLocaleDateString()}`,
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const content = await renderMDX(note.content);

  return (
    <article>
      <h1 className="title">{note.title}</h1>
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
      <div className="prose prose-sm mt-4 max-w-none [&>p:last-of-type]:mb-0">
        {content}
      </div>
    </article>
  );
}
