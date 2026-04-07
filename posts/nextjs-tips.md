---
title: Next.js App Router で知っておきたい Tips 5選
date: "2026-04-05"
description: Next.js の App Router を使う中で学んだ便利な Tips をまとめました。日々の開発に役立てば幸いです。
tags:
  - Next.js
  - React
  - TypeScript
status: published
---

## はじめに

Next.js の App Router（`app/` ディレクトリ）を使い始めてしばらく経ちますが、Pages Router との違いで戸惑った点や、知っておくと便利な Tips を紹介します。

## 1. Server Components と Client Components の使い分け

App Router ではデフォルトで **Server Component** になります。

```tsx
// Server Component（デフォルト）
// データフェッチや重い処理をサーバーで実行できる
async function PostList() {
  const posts = await getPosts(); // サーバーで実行
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

`useState` や `useEffect`、イベントハンドラが必要な場合は先頭に `"use client"` を追加します。

```tsx
"use client";
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

## 2. generateStaticParams で静的生成

動的ルート（`[slug]`）を静的に生成するには `generateStaticParams` を使います。

```tsx
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
```

## 3. Metadata API でSEO対応

`export const metadata` または `generateMetadata` で各ページのメタ情報を設定できます。

```tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.description,
    openGraph: { title: post.title, description: post.description },
  };
}
```

## 4. Route Groups でレイアウトを分ける

`(group)` という括弧付きフォルダを使うと、URLに影響せずレイアウトを分けられます。

```
app/
  (marketing)/
    layout.tsx  ← マーケティング用レイアウト
    page.tsx
  (app)/
    layout.tsx  ← アプリ用レイアウト
    dashboard/
      page.tsx
```

## 5. loading.tsx でストリーミング

`loading.tsx` を配置するだけで、ページのロード中にスケルトンやスピナーを表示できます。

```tsx
// app/blog/loading.tsx
export default function Loading() {
  return <div className="animate-pulse">読み込み中...</div>;
}
```

## まとめ

App Router は最初戸惑いますが、慣れると非常に強力です。
ぜひ試してみてください！
