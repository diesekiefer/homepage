import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const postsDirectory = path.join(process.cwd(), "posts");

export type PostStatus = "published" | "draft";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  status: PostStatus;
}

export interface Post extends PostMeta {
  content: string;
}

function ensurePostsDir() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

export function getAllPosts(includesDrafts = false): PostMeta[] {
  ensurePostsDir();
  const fileNames = fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md"));

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    return {
      slug,
      title: data.title ?? "Untitled",
      date: data.date ?? new Date().toISOString().slice(0, 10),
      description: data.description ?? "",
      tags: data.tags ?? [],
      status: (data.status ?? "draft") as PostStatus,
    };
  });

  return posts
    .filter((p) => includesDrafts || p.status === "published")
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  ensurePostsDir();
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  return {
    slug,
    title: data.title ?? "Untitled",
    date: data.date ?? new Date().toISOString().slice(0, 10),
    description: data.description ?? "",
    tags: data.tags ?? [],
    status: (data.status ?? "draft") as PostStatus,
    content: processed.toString(),
  };
}

export function savePost(
  slug: string,
  data: {
    title: string;
    date: string;
    description: string;
    tags: string[];
    status: PostStatus;
    body: string;
  }
): void {
  ensurePostsDir();
  const frontmatter = matter.stringify(data.body, {
    title: data.title,
    date: data.date,
    description: data.description,
    tags: data.tags,
    status: data.status,
  });
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  fs.writeFileSync(fullPath, frontmatter, "utf8");
}

export function deletePost(slug: string): void {
  ensurePostsDir();
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

export function getRawPost(slug: string): {
  title: string;
  date: string;
  description: string;
  tags: string[];
  status: PostStatus;
  body: string;
} | null {
  ensurePostsDir();
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    title: data.title ?? "",
    date: data.date ?? new Date().toISOString().slice(0, 10),
    description: data.description ?? "",
    tags: data.tags ?? [],
    status: (data.status ?? "draft") as PostStatus,
    body: content,
  };
}
