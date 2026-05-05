import Link from "next/link";
import FormattedDate from "@/components/FormattedDate";
import type { Post } from "@/lib/content";

interface Props {
  post: Post;
  readingTime: string;
}

export default function Masthead({ post, readingTime }: Props) {
  const dateTimeOptions: Intl.DateTimeFormatOptions = { month: "long" };

  return (
    <>
      {post.draft && <span className="text-base text-red-500">(Draft)</span>}
      <h1 className="title">{post.title}</h1>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="font-semibold">
          <FormattedDate date={post.publishDate} dateTimeOptions={dateTimeOptions} /> /{" "}
          {readingTime}
        </p>
        {post.updatedDate && (
          <span className="bg-quote/5 text-quote rounded-lg px-2 py-1">
            Updated:
            <FormattedDate
              className="ms-1"
              date={post.updatedDate}
              dateTimeOptions={dateTimeOptions}
            />
          </span>
        )}
      </div>
      {!!post.tags?.length && (
        <div className="mt-2">
          <svg
            aria-hidden="true"
            className="inline-block h-6 w-6"
            fill="none"
            focusable="false"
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
          {post.tags.map((tag, i) => (
            <span key={tag} className="contents">
              <Link
                className="cactus-link inline-block before:content-['#']"
                href={`/tags/${tag}/`}
              >
                <span className="sr-only">View more blogs with the tag&nbsp;</span>
                {tag}
              </Link>
              {i < post.tags.length - 1 && ", "}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
