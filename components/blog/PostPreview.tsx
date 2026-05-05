import Link from "next/link";
import FormattedDate from "@/components/FormattedDate";
import type { Post } from "@/lib/content";

interface Props {
  post: Post;
  as?: "h2" | "h3" | "div";
  withDesc?: boolean;
}

export default function PostPreview({ post, as: Tag = "div", withDesc = false }: Props) {
  return (
    <>
      <FormattedDate
        className="text-muted min-w-30 font-semibold"
        date={post.publishDate}
      />
      <Tag>
        {post.draft && <span className="text-red-500">(Draft) </span>}
        <Link className="cactus-link" href={`/posts/${post.slug}/`}>
          {post.title}
        </Link>
      </Tag>
      {withDesc && (
        <q className="line-clamp-3 italic">{post.description}</q>
      )}
    </>
  );
}
