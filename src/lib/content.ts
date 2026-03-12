import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export type ContentPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  locale: string;
  image?: string;
  content: string;
};

/**
 * Get all posts for a locale and optional category.
 * Files are stored as: content/{locale}/{category}/{slug}.md
 * Or simply: content/{locale}/{slug}.md
 *
 * Frontmatter format:
 * ---
 * title: "Mon article"
 * description: "Description courte"
 * date: "2026-03-12"
 * category: "use-case"
 * image: "/images/my-image.png"
 * ---
 */
export function getAllPosts(locale: string, category?: string): ContentPost[] {
  const localeDir = path.join(contentDirectory, locale);

  if (!fs.existsSync(localeDir)) return [];

  const posts: ContentPost[] = [];

  function readDir(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        readDir(path.join(dir, entry.name));
      } else if (entry.name.endsWith(".md")) {
        const filePath = path.join(dir, entry.name);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const { data, content } = matter(fileContent);

        const post: ContentPost = {
          slug: entry.name.replace(/\.md$/, ""),
          title: data.title || entry.name.replace(/\.md$/, ""),
          description: data.description || "",
          date: data.date || "",
          category: data.category || path.basename(dir),
          locale,
          image: data.image,
          content,
        };

        if (!category || post.category === category) {
          posts.push(post);
        }
      }
    }
  }

  readDir(localeDir);
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(
  locale: string,
  slug: string
): ContentPost | null {
  const posts = getAllPosts(locale);
  return posts.find((p) => p.slug === slug) || null;
}
