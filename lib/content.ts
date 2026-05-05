import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { sortByDate } from "./date";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface PostFrontmatter {
  title: string;
  description: string;
  publishDate: Date;
  updatedDate?: Date;
  tags: string[];
  draft: boolean;
  ogImage?: string;
  pinned: boolean;
  coverImage?: {
    src: string;
    alt: string;
  };
}

export interface Post {
  slug: string;
  content: string;
  readingTime: string;
  title: string;
  description: string;
  publishDate: Date;
  updatedDate?: Date;
  tags: string[];
  draft: boolean;
  ogImage?: string;
  pinned: boolean;
}

export interface NoteFrontmatter {
  title: string;
  description?: string;
  publishDate: Date;
}

export interface Note {
  slug: string;
  content: string;
  title: string;
  description?: string;
  publishDate: Date;
}

export interface TagMeta {
  slug: string;
  content: string;
  title?: string;
  description?: string;
}

function removeDupsAndLowerCase(array: string[]): string[] {
  return [...new Set(array.map((str) => str.toLowerCase()))];
}

/** Recursively find all .md/.mdx files in a directory */
function findMarkdownFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findMarkdownFiles(fullPath));
    } else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) {
      results.push(fullPath);
    }
  }
  return results;
}

/** Derive slug from file path relative to the content type directory */
function deriveSlug(filePath: string, baseDir: string): string {
  const relative = path.relative(baseDir, filePath);
  const parsed = path.parse(relative);

  // If it's an index.md inside a folder, use the folder name as slug
  if (parsed.name === "index") {
    return parsed.dir.replace(/\\/g, "/");
  }

  // Otherwise join dir + name
  const slug = parsed.dir
    ? `${parsed.dir}/${parsed.name}`.replace(/\\/g, "/")
    : parsed.name;
  return slug;
}

/** Get all posts, filtered for drafts in production */
export function getAllPosts(): Post[] {
  const postsDir = path.join(CONTENT_DIR, "post");
  const files = findMarkdownFiles(postsDir);

  const posts = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const slug = deriveSlug(filePath, postsDir);
    const rt = readingTime(content);

    return {
      slug,
      content,
      readingTime: rt.text,
      title: data.title || "",
      description: data.description || "",
      publishDate: new Date(data.publishDate),
      updatedDate: data.updatedDate ? new Date(data.updatedDate) : undefined,
      tags: removeDupsAndLowerCase(data.tags || []),
      draft: data.draft ?? false,
      ogImage: data.ogImage,
      pinned: data.pinned ?? false,
    } satisfies Post;
  });

  // Filter drafts in production
  const filtered =
    process.env.NODE_ENV === "production"
      ? posts.filter((p) => !p.draft)
      : posts;

  return filtered.sort(sortByDate);
}

/** Get a single post by slug */
export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Get all notes */
export function getAllNotes(): Note[] {
  const notesDir = path.join(CONTENT_DIR, "note");
  const files = findMarkdownFiles(notesDir);

  const notes = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const slug = deriveSlug(filePath, notesDir);

    return {
      slug,
      content,
      title: data.title || "",
      description: data.description,
      publishDate: new Date(data.publishDate),
    } satisfies Note;
  });

  return notes.sort(sortByDate);
}

/** Get a single note by slug */
export function getNoteBySlug(slug: string): Note | undefined {
  return getAllNotes().find((n) => n.slug === slug);
}

/** Get tag metadata */
export function getTagMeta(tag: string): TagMeta | undefined {
  const tagDir = path.join(CONTENT_DIR, "tag");
  const files = findMarkdownFiles(tagDir);

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const slug = deriveSlug(filePath, tagDir);
    if (slug === tag) {
      return {
        slug,
        content,
        title: data.title,
        description: data.description,
      };
    }
  }
  return undefined;
}

/** Get all unique tags from posts */
export function getUniqueTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.tags))];
}

/** Get unique tags with counts, sorted by count desc */
export function getUniqueTagsWithCount(
  posts: Post[]
): [string, number][] {
  const allTags = posts.flatMap((p) => p.tags);
  const map = new Map<string, number>();
  for (const t of allTags) {
    map.set(t, (map.get(t) ?? 0) + 1);
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

/** Group posts by year */
export function groupPostsByYear(
  posts: Post[]
): Record<string, Post[]> {
  const groups: Record<string, Post[]> = {};
  for (const post of posts) {
    const year = post.publishDate.getFullYear().toString();
    if (!groups[year]) groups[year] = [];
    groups[year].push(post);
  }
  return groups;
}
