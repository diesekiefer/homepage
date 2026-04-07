"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PostMeta } from "@/lib/posts";

export default function AdminPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<PostMeta[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (slug: string, title: string) => {
    if (!confirm(`「${title}」を削除しますか？`)) return;
    await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    await fetchPosts();
  };

  const handleToggleStatus = async (post: PostMeta) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/posts/${post.slug}`);
    const raw = await res.json();
    await fetch(`/api/posts/${post.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...raw, status: newStatus, content: raw.body }),
    });
    await fetchPosts();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">管理ページ</h1>
          <p className="text-gray-600 mt-1">ブログ記事の管理</p>
        </div>
        <Link
          href="/admin/new"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          + 新しい記事
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-12">読み込み中...</p>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-500 text-lg mb-4">記事がありません。</p>
          <Link
            href="/admin/new"
            className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            最初の記事を書く
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">タイトル</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">日付</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">状態</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {posts.map((post) => (
                <tr key={post.slug} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{post.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">/blog/{post.slug}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{post.date}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggleStatus(post)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        post.status === "published"
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                      }`}
                    >
                      {post.status === "published" ? "公開中" : "下書き"}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-3">
                      {post.status === "published" && (
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-sm text-blue-600 hover:text-blue-800"
                          target="_blank"
                        >
                          表示
                        </Link>
                      )}
                      <Link
                        href={`/admin/edit/${post.slug}`}
                        className="text-sm text-gray-600 hover:text-gray-900"
                      >
                        編集
                      </Link>
                      <button
                        onClick={() => handleDelete(post.slug, post.title)}
                        className="text-sm text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        削除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
