import { NextResponse } from "next/server";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

export async function POST(request: Request) {
  const { content } = await request.json();
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content || "");
  return NextResponse.json({ html: processed.toString() });
}
