import { NextResponse } from "next/server";
import { getAllPosts, savePost, deletePost } from "@/lib/posts";
import type { PostStatus } from "@/lib/posts";

// GET /api/posts - list all posts (including drafts)
export async function GET() {
  const posts = getAllPosts(true);
  return NextResponse.json(posts);
}

// POST /api/posts - create a new post
export async function POST(request: Request) {
  const body = await request.json();
  const { slug, title, date, description, tags, status, content } = body;

  if (!slug || !title) {
    return NextResponse.json({ error: "slug and title are required" }, { status: 400 });
  }

  const safeSlug = slug
    .toLowerCase()
    .replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9fff-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  savePost(safeSlug, {
    title,
    date: date || new Date().toISOString().slice(0, 10),
    description: description || "",
    tags: tags || [],
    status: (status || "draft") as PostStatus,
    body: content || "",
  });

  return NextResponse.json({ slug: safeSlug }, { status: 201 });
}
