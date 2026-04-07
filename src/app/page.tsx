import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const recentPosts = getAllPosts(false).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero / Self Introduction */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold flex-shrink-0 shadow-lg">
            Y
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">山田 太郎</h1>
            <p className="text-blue-600 font-medium mb-4">Software Engineer</p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Webエンジニアとして働いています。主にフロントエンド開発（React / Next.js）とバックエンド（Node.js / Python）を担当しています。
              新しい技術を学ぶことが好きで、このブログでは日々の気づきや技術的なトピックを発信しています。
            </p>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Node.js", "Python"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">経歴</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                2020年〜 : 株式会社〇〇 フロントエンドエンジニア
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                2018年〜2020年 : フリーランスWebデベロッパー
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                2018年 : ○○大学 情報工学科 卒業
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">趣味・興味</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                OSS開発・コントリビューション
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                読書（技術書・SF小説）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">▸</span>
                ハイキング・アウトドア
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 pb-2 border-b border-gray-200 flex-1">
              最近のブログ記事
            </h2>
            <Link
              href="/blog"
              className="ml-4 text-sm text-blue-600 hover:text-blue-800 font-medium whitespace-nowrap"
            >
              すべて見る →
            </Link>
          </div>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                    {post.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">{post.description}</p>
                    )}
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <time className="text-xs text-gray-400 whitespace-nowrap mt-1">{post.date}</time>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
