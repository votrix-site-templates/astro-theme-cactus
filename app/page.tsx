import Link from "next/link";
import PostPreview from "@/components/blog/PostPreview";
import SocialList from "@/components/SocialList";
import FormattedDate from "@/components/FormattedDate";
import { getAllPosts, getAllNotes } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import type { Note } from "@/lib/content";

const MAX_POSTS = 10;
const MAX_PINNED_POSTS = 3;
const MAX_NOTES = 5;

async function NotePreview({ note }: { note: Note }) {
  const content = await renderMDX(note.content);
  return (
    <article className="bg-global-text/5 inline-grid rounded-md px-4 py-3">
      <h3 className="title text-base">
        <Link className="cactus-link" href={`/notes/${note.slug}/`}>
          {note.title}
        </Link>
      </h3>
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

export default async function HomePage() {
  const allPosts = getAllPosts();
  const latestPosts = allPosts.slice(0, MAX_POSTS);
  const pinnedPosts = allPosts.filter((p) => p.pinned).slice(0, MAX_PINNED_POSTS);
  const latestNotes = getAllNotes().slice(0, MAX_NOTES);

  return (
    <>
      <section>
        <h1 className="title mb-12">Hello World!</h1>
        <p className="mb-4">
          Hi, I&apos;m a theme for Next.js, a simple starter that you can use to create
          your website or blog. If you want to know more about how you can customise me,
          add more posts, and make it your own, click on the GitHub icon link below and it
          will take you to my repo.
        </p>
        <SocialList />
      </section>

      {pinnedPosts.length > 0 && (
        <section className="mt-16">
          <h2 className="title mb-6 text-xl">Pinned Posts</h2>
          <ul className="space-y-4" role="list">
            {pinnedPosts.map((p) => (
              <li key={p.slug} className="grid gap-1 sm:grid-cols-[auto_1fr]">
                <PostPreview post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-16">
        <h2 className="title text-accent mb-6 text-xl">
          <Link href="/posts/">Posts</Link>
        </h2>
        <ul className="space-y-4" role="list">
          {latestPosts.map((p) => (
            <li key={p.slug} className="grid gap-1 sm:grid-cols-[auto_1fr]">
              <PostPreview post={p} />
            </li>
          ))}
        </ul>
      </section>

      {latestNotes.length > 0 && (
        <section className="mt-16">
          <h2 className="title text-accent mb-6 text-xl">
            <Link href="/notes/">Notes</Link>
          </h2>
          <ul className="space-y-6" role="list">
            {latestNotes.map((note) => (
              <li key={note.slug}>
                <NotePreview note={note} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
