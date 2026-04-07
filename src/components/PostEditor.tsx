"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { PostStatus } from "@/lib/posts";

interface PostEditorProps {
  initialSlug?: string;
  initialData?: {
    title: string;
    date: string;
    description: string;
    tags: string[];
    status: PostStatus;
    body: string;
  };
  isEdit?: boolean;
}

export default function PostEditor({ initialSlug = "", initialData, isEdit = false }: PostEditorProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [slug, setSlug] = useState(initialSlug);
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [date, setDate] = useState(initialData?.date ?? new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [tagsInput, setTagsInput] = useState(initialData?.tags.join(", ") ?? "");
  const [status, setStatus] = useState<PostStatus>(initialData?.status ?? "draft");
  const [body, setBody] = useState(initialData?.body ?? "");
  const [preview, setPreview] = useState(false);
  const [renderedHtml, setRenderedHtml] = useState("");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && !slug) {
      setSlug(
        val
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
          .replace(/^-+|-+$/g, "")
      );
    }
  };

  const handlePreview = async () => {
    if (!preview) {
      const res = await fetch("/api/preview-md", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: body }),
      });
      if (res.ok) {
        const { html } = await res.json();
        setRenderedHtml(html);
      }
    }
    setPreview((p) => !p);
  };

  const handleSave = async (saveStatus: PostStatus) => {
    setSaving(true);
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      slug: isEdit ? undefined : slug,
      title,
      date,
      description,
      tags,
      status: saveStatus,
      content: body,
    };

    try {
      if (isEdit) {
        const res = await fetch(`/api/posts/${initialSlug}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Save failed");
      } else {
        const res = await fetch("/api/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Save failed");
        const data = await res.json();
        router.push(`/admin/edit/${data.slug}`);
        return;
      }
      setStatus(saveStatus);
      alert(saveStatus === "published" ? "公開しました！" : "下書きを保存しました。");
    } catch {
      alert("保存に失敗しました。");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button onClick={() => router.push("/admin")} className="text-sm text-blue-600 hover:text-blue-800 mb-2 block">
            ← 管理ページへ戻る
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? "記事を編集" : "新しい記事"}
          </h1>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handlePreview}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            {preview ? "編集に戻る" : "プレビュー"}
          </button>
          <button
            onClick={() => handleSave("draft")}
            disabled={saving || !title}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm disabled:opacity-50"
          >
            下書き保存
          </button>
          <button
            onClick={() => handleSave("published")}
            disabled={saving || !title}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50"
          >
            {status === "published" ? "更新して公開" : "公開する"}
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">タイトル *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="記事のタイトル"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
        </div>

        {/* Slug (only for new posts) */}
        {!isEdit && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">スラッグ (URL)</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">/blog/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.replace(/[^a-z0-9-]/g, ""))}
                placeholder="my-post-slug"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}

        {/* Meta row */}
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">公開日</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">タグ（カンマ区切り）</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, TypeScript, Next.js"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">概要</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="記事の短い説明（一覧ページや SEO に使用）"
            rows={2}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
          />
        </div>

        {/* Body */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">本文（Markdown）</label>
          {preview ? (
            <div
              className="prose min-h-64 bg-white border border-gray-300 rounded-lg p-6"
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />
          ) : (
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Markdown で記事を書いてください..."
              rows={20}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-y"
            />
          )}
        </div>

        {/* Status indicator */}
        <div className="text-right text-xs text-gray-400">
          現在の状態: <span className={status === "published" ? "text-green-600 font-medium" : "text-yellow-600 font-medium"}>
            {status === "published" ? "公開中" : "下書き"}
          </span>
        </div>
      </div>
    </div>
  );
}
