"use client";

import PostEditor from "@/components/PostEditor";
import type { PostStatus } from "@/lib/posts";

interface Props {
  slug: string;
  initialData: {
    title: string;
    date: string;
    description: string;
    tags: string[];
    status: PostStatus;
    body: string;
  };
}

export default function PostEditorClient({ slug, initialData }: Props) {
  return (
    <PostEditor initialSlug={slug} initialData={initialData} isEdit={true} />
  );
}
