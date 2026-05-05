import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import rehypeUnwrapImages from "rehype-unwrap-images";
import remarkGfm from "remark-gfm";

export interface Heading {
  depth: number;
  slug: string;
  text: string;
}

/** Extract headings from markdown source */
export function extractHeadings(source: string): Heading[] {
  const headings: Heading[] = [];
  const lines = source.split("\n");

  for (const line of lines) {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const depth = match[1].length;
      const text = match[2]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // strip links
        .replace(/[`*_~]/g, "") // strip inline formatting
        .trim();
      const slug = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
      headings.push({ depth, slug, text });
    }
  }

  return headings;
}

/** Render MDX content to React elements */
export async function renderMDX(source: string) {
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            { behavior: "wrap", properties: { className: ["not-prose"] } },
          ],
          [
            rehypeExternalLinks,
            { rel: ["noreferrer", "noopener"], target: "_blank" },
          ],
          rehypeUnwrapImages,
        ],
      },
    },
  });

  return content;
}
