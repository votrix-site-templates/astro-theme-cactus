import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts, getUniqueTagsWithCount } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Tags",
  description: "A list of all the topics I've written about in my posts",
};

export default function TagsPage() {
  const allPosts = getAllPosts();
  const allTags = getUniqueTagsWithCount(allPosts);

  return (
    <>
      <h1 className="title mb-6">Tags</h1>
      <ul className="space-y-4">
        {allTags.map(([tag, count]) => (
          <li key={tag} className="flex items-center gap-x-2">
            <Link
              className="cactus-link inline-block"
              href={`/tags/${tag}/`}
              title={`View posts with the tag: ${tag}`}
            >
              #{tag}
            </Link>
            <span className="inline-block">
              - {count} Post{count > 1 && "s"}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
