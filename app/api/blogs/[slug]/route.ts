// src/app/api/blogs/[slug]/route.ts
import { NextResponse } from "next/server";
import { blogs } from "@/app/blog/data/blogs"; // Adjust path to your data file

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const blog = blogs[slug as keyof typeof blogs];

  if (!blog) {
    return NextResponse.json({ error: "Blog not found" }, { status: 404 });
  }

  return NextResponse.json(blog);
}