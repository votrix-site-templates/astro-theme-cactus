import Link from "next/link";
import type { Metadata } from "next";
import PostPreview from "@/components/blog/PostPreview";
import { getAllPosts, getUniqueTags, groupPostsByYear } from "@/lib/content";

export const metadata: Metadata = {
  title: "Posts",
  description: "Read my collection of posts and the things that interest me",
};

const MAX_TAGS = 7;
const MAX_PINNED_POSTS = 3;

export default function PostsPage() {
  const allPosts = getAllPosts();
  const uniqueTags = getUniqueTags(allPosts).slice(0, MAX_TAGS);
  const pinnedPosts = allPosts.filter((p) => p.pinned).slice(0, MAX_PINNED_POSTS);
  const grouped = groupPostsByYear(allPosts);
  const descYearKeys = Object.keys(grouped).sort((a, b) => +b - +a);

  return (
    <>
      <div className="mb-12 flex items-center gap-3">
        <h1 className="title">Posts</h1>
        <a className="text-accent" href="/rss.xml/" target="_blank">
          <span className="sr-only">RSS feed</span>
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            fill="currentColor"
            focusable="false"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1Z" />
          </svg>
        </a>
      </div>

      <div className="grid sm:grid-cols-[3fr_1fr] sm:gap-x-8 sm:gap-y-16">
        <div>
          {pinnedPosts.length > 0 && (
            <section className="mb-16">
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
          {descYearKeys.map((yearKey) => (
            <section key={yearKey} className="mb-16">
              <h2 id={`year-${yearKey}`} className="title text-lg">
                <span className="sr-only">Posts in</span>
                {yearKey}
              </h2>
              <ul className="mt-5 space-y-4 text-start">
                {grouped[yearKey]?.map((p) => (
                  <li
                    key={p.slug}
                    className="grid gap-1 sm:grid-cols-[auto_1fr] sm:[&_q]:col-start-2"
                  >
                    <PostPreview post={p} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {uniqueTags.length > 0 && (
          <aside>
            <h2 className="title mb-4 flex items-center gap-1 text-lg">
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                stroke="var(--color-muted)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0 0h24v24H0z" fill="none" stroke="none" />
                <path d="M7.859 6h-2.834a2.025 2.025 0 0 0 -2.025 2.025v2.834c0 .537 .213 1.052 .593 1.432l6.116 6.116a2.025 2.025 0 0 0 2.864 0l2.834 -2.834a2.025 2.025 0 0 0 0 -2.864l-6.117 -6.116a2.025 2.025 0 0 0 -1.431 -.593z" />
                <path d="M17.573 18.407l2.834 -2.834a2.025 2.025 0 0 0 0 -2.864l-7.117 -7.116" />
                <path d="M6 9h-.01" />
              </svg>
              Tags
            </h2>
            <ul className="flex flex-wrap gap-2">
              {uniqueTags.map((tag) => (
                <li key={tag}>
                  <Link
                    className="cactus-link flex items-center justify-center"
                    href={`/tags/${tag}/`}
                  >
                    <span aria-hidden="true">#</span>
                    <span className="sr-only">View all posts with the tag</span>
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="mt-4 block sm:text-end">
              <Link className="hover:text-link" href="/tags/">
                View all <span aria-hidden="true">&rarr;</span>
                <span className="sr-only">blog tags</span>
              </Link>
            </span>
          </aside>
        )}
      </div>
    </>
  );
}
