import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostMeta } from "@/types";
import { formatDate } from "@/lib/format";
import {
  postFrontmatterSchema,
  slugSchema,
} from "@/lib/validations/post.schema";

const POSTS_DIR = path.resolve(process.cwd(), "src/content/posts");

function readPostFile(slug: string): Post {
  const parsedSlug = slugSchema.parse(slug);
  const filePath = path.resolve(POSTS_DIR, `${parsedSlug}.mdx`);

  // Defesa extra contra path traversal
  if (!filePath.startsWith(POSTS_DIR + path.sep)) {
    throw new Error("Caminho inválido");
  }

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const result = postFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Frontmatter inválido em ${parsedSlug}.mdx: ${JSON.stringify(result.error.flatten().fieldErrors)}`,
    );
  }

  const minutes = Math.max(1, Math.ceil(readingTime(content).minutes));
  return {
    meta: {
      slug: parsedSlug,
      ...result.data,
      dateFormatted: formatDate(result.data.date),
      readTime: `${minutes} min de leitura`,
    },
    content,
  };
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => readPostFile(slug).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): Post | null {
  if (!slugSchema.safeParse(slug).success) return null;
  if (!getAllPostSlugs().includes(slug)) return null;
  return readPostFile(slug);
}

/** Próximo artigo (mais antigo); volta ao mais recente no fim da lista. */
export function getNextPost(slug: string): PostMeta | null {
  const all = getAllPosts();
  if (all.length < 2) return null;
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}
