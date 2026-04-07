import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getAllPosts } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts(false);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | My Homepage`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <nav className="mb-8">
        <Link href="/blog" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          ← ブログ一覧に戻る
        </Link>
      </nav>

      <article>
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <time className="text-sm text-gray-500">{post.date}</time>
            {post.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
          {post.description && (
            <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-blue-300 pl-4 italic">
              {post.description}
            </p>
          )}
        </header>

        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <footer className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
          <Link href="/blog" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            ← ブログ一覧に戻る
          </Link>
          <Link
            href={`/admin/edit/${post.slug}`}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            この記事を編集
          </Link>
        </footer>
      </article>
    </div>
  );
}
