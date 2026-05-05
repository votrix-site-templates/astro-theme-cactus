import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Masthead from "@/components/blog/Masthead";
import TOC from "@/components/blog/TOC";
import ScrollToTop from "@/components/blog/ScrollToTop";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { renderMDX, extractHeadings } from "@/lib/mdx";
import { siteConfig } from "@/lib/site-config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const ogImage = post.ogImage || `/api/og/${post.slug}/`;
  const articleDate = (post.updatedDate ?? post.publishDate).toISOString();

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: articleDate,
      authors: [siteConfig.author],
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const content = await renderMDX(post.content);

  return (
    <article className="grow break-words">
      <div id="blog-hero" className="mb-12">
        <Masthead post={post} readingTime={post.readingTime} />
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        {headings.length > 0 && <TOC headings={headings} />}
        <div className="prose prose-sm prose-headings:font-semibold prose-headings:text-accent-2 prose-headings:before:absolute prose-headings:before:-ms-4 prose-headings:before:text-muted prose-headings:hover:before:text-accent sm:prose-headings:before:content-['#'] sm:prose-th:before:content-none">
          {content}
        </div>
      </div>
      <ScrollToTop />
    </article>
  );
}
