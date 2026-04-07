---
title: TypeScript のジェネリクスを今日こそ理解する
date: "2026-03-28"
description: TypeScript のジェネリクスを「なんとなく使っている」から「ちゃんと理解して使える」に昇華させるための記事です。
tags:
  - TypeScript
  - 入門
status: draft
---

## ジェネリクスとは

ジェネリクスは「型の引数」です。関数やクラスを特定の型に縛らず、柔軟に使えるようにする仕組みです。

```typescript
// ジェネリクスなし：any を使うと型安全性が失われる
function identity(arg: any): any {
  return arg;
}

// ジェネリクスあり：型が保持される
function identity<T>(arg: T): T {
  return arg;
}

const str = identity("hello"); // string
const num = identity(42);       // number
```

## 制約（extends）

```typescript
// T は length プロパティを持つ型に限定
function getLength<T extends { length: number }>(arg: T): number {
  return arg.length;
}

getLength("hello");   // OK
getLength([1, 2, 3]); // OK
getLength(42);        // Error: number には length がない
```

続きは次回...（下書き）
