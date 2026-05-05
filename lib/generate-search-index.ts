/**
 * This script generates a search index JSON file at build time.
 * It is called during the build process to create public/search-index.json
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface SearchItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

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

function deriveSlug(filePath: string, baseDir: string): string {
  const relative = path.relative(baseDir, filePath);
  const parsed = path.parse(relative);
  if (parsed.name === "index") {
    return parsed.dir.replace(/\\/g, "/");
  }
  return parsed.dir
    ? `${parsed.dir}/${parsed.name}`.replace(/\\/g, "/")
    : parsed.name;
}

export function generateSearchIndex(): SearchItem[] {
  const postsDir = path.join(process.cwd(), "content", "post");
  const files = findMarkdownFiles(postsDir);

  return files
    .map((filePath) => {
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(raw);

      if (data.draft && process.env.NODE_ENV === "production") return null;

      return {
        slug: deriveSlug(filePath, postsDir),
        title: data.title || "",
        description: data.description || "",
        tags: (data.tags || []).map((t: string) => t.toLowerCase()),
      };
    })
    .filter(Boolean) as SearchItem[];
}

// When run directly, write the file
if (typeof require !== "undefined" && require.main === module) {
  const index = generateSearchIndex();
  const outPath = path.join(process.cwd(), "public", "search-index.json");
  fs.writeFileSync(outPath, JSON.stringify(index, null, 2));
  console.log(`Search index generated: ${index.length} items`);
}
