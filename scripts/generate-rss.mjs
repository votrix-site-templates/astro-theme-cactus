// Build-time RSS feed generator — runs before `next build`
// Outputs a static public/rss.xml so no server route is needed

import { readFileSync, writeFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const siteUrl = "https://your-domain.com/";
const siteTitle = "Cactus Blog";
const siteDescription = "An opinionated blog theme built with Next.js";

function getPosts() {
  const postsDir = join(ROOT, "content/post");
  const entries = readdirSync(postsDir, { withFileTypes: true });

  const posts = [];

  for (const entry of entries) {
    let filePath;
    if (entry.isDirectory()) {
      filePath = join(postsDir, entry.name, "index.md");
    } else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) {
      filePath = join(postsDir, entry.name);
    } else {
      continue;
    }

    try {
      const raw = readFileSync(filePath, "utf-8");
      const { data } = matter(raw);
      if (data.draft) continue;
      posts.push({
        slug: entry.isDirectory() ? entry.name : entry.name.replace(/\.mdx?$/, ""),
        title: data.title ?? "Untitled",
        description: data.description ?? "",
        publishDate: new Date(data.publishDate ?? Date.now()),
      });
    } catch {
      // skip missing index files
    }
  }

  return posts.sort((a, b) => b.publishDate - a.publishDate);
}

const posts = getPosts();

const items = posts
  .map(
    (post) => `
  <item>
    <title><![CDATA[${post.title}]]></title>
    <description><![CDATA[${post.description}]]></description>
    <link>${siteUrl}posts/${post.slug}/</link>
    <guid>${siteUrl}posts/${post.slug}/</guid>
    <pubDate>${post.publishDate.toUTCString()}</pubDate>
  </item>`
  )
  .join("");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteTitle}</title>
    <description>${siteDescription}</description>
    <link>${siteUrl}</link>
    <atom:link href="${siteUrl}rss.xml" rel="self" type="application/rss+xml"/>
    <language>en</language>
    ${items}
  </channel>
</rss>`;

writeFileSync(join(ROOT, "public/rss.xml"), xml);
console.log(`RSS feed generated: ${posts.length} posts -> public/rss.xml`);
