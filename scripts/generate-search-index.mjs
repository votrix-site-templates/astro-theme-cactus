import fs from "fs";
import path from "path";
import matter from "gray-matter";

function findMarkdownFiles(dir) {
  const results = [];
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

function deriveSlug(filePath, baseDir) {
  const relative = path.relative(baseDir, filePath);
  const parsed = path.parse(relative);
  if (parsed.name === "index") return parsed.dir.replace(/\\/g, "/");
  return parsed.dir
    ? `${parsed.dir}/${parsed.name}`.replace(/\\/g, "/")
    : parsed.name;
}

const postsDir = path.join(process.cwd(), "content", "post");
const files = findMarkdownFiles(postsDir);

const index = files
  .map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    if (data.draft) return null;
    return {
      slug: deriveSlug(filePath, postsDir),
      title: data.title || "",
      description: data.description || "",
      tags: (data.tags || []).map((t) => t.toLowerCase()),
    };
  })
  .filter(Boolean);

const outPath = path.join(process.cwd(), "public", "search-index.json");
fs.writeFileSync(outPath, JSON.stringify(index, null, 2));
console.log(`Search index generated: ${index.length} items -> ${outPath}`);
