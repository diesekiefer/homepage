import { notFound } from "next/navigation";
import { getRawPost } from "@/lib/posts";
import PostEditorClient from "./PostEditorClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getRawPost(slug);
  if (!post) notFound();

  return <PostEditorClient slug={slug} initialData={post} />;
}
