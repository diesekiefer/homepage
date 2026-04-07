import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ブログ</h1>
        <p className="text-gray-600">技術・日常・気づきなどを書いています。</p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg mb-4">まだ記事がありません。</p>
          <Link
            href="/admin/new"
            className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            最初の記事を書く
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {post.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 flex-wrap">
                      <time className="text-xs text-gray-400">{post.date}</time>
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-blue-500 text-lg mt-1">→</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
