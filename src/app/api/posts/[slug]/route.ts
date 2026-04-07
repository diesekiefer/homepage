import { NextResponse } from "next/server";
import { getRawPost, savePost, deletePost } from "@/lib/posts";
import type { PostStatus } from "@/lib/posts";

interface Params {
  params: Promise<{ slug: string }>;
}

// GET /api/posts/[slug]
export async function GET(_req: Request, { params }: Params) {
  const { slug } = await params;
  const post = getRawPost(slug);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ slug, ...post });
}

// PUT /api/posts/[slug]
export async function PUT(request: Request, { params }: Params) {
  const { slug } = await params;
  const body = await request.json();
  const { title, date, description, tags, status, content } = body;

  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  savePost(slug, {
    title,
    date: date || new Date().toISOString().slice(0, 10),
    description: description || "",
    tags: tags || [],
    status: (status || "draft") as PostStatus,
    body: content || "",
  });

  return NextResponse.json({ slug });
}

// DELETE /api/posts/[slug]
export async function DELETE(_req: Request, { params }: Params) {
  const { slug } = await params;
  deletePost(slug);
  return NextResponse.json({ success: true });
}
