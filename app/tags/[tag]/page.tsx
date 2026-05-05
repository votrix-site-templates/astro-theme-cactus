import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostPreview from "@/components/blog/PostPreview";
import { getAllPosts, getUniqueTags, getTagMeta } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const allPosts = getAllPosts();
  const tags = getUniqueTags(allPosts);
  return tags.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const tagMeta = getTagMeta(tag);
  return {
    title: tagMeta?.title ?? `Posts about ${tag}`,
    description: tagMeta?.description ?? `View all posts with the tag - ${tag}`,
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const allPosts = getAllPosts();
  const postsWithTag = allPosts.filter((p) => p.tags.includes(tag));

  if (postsWithTag.length === 0) notFound();

  const tagMeta = getTagMeta(tag);
  let tagContent: React.ReactNode = null;
  if (tagMeta?.content) {
    tagContent = await renderMDX(tagMeta.content);
  }

  return (
    <>
      <nav className="mb-8" aria-label="Breadcrumbs">
        <ul className="flex items-center">
          <li className="flex items-center">
            <Link className="text-accent" href="/tags/">
              Tags
            </Link>
            <svg
              aria-hidden="true"
              className="mx-1.5 h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
          <li aria-current="page">
            <span aria-hidden="true">#</span>
            {tag}
          </li>
        </ul>
      </nav>
      <h1 className="title capitalize">{tagMeta?.title ?? `Posts about ${tag}`}</h1>
      <div className="prose prose-sm mb-16 max-w-none">
        {tagMeta?.description && <p>{tagMeta.description}</p>}
        {tagContent}
      </div>
      <ul className="space-y-4">
        {postsWithTag.map((p) => (
          <li key={p.slug} className="grid gap-1 sm:grid-cols-[auto_1fr]">
            <PostPreview as="h2" post={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
