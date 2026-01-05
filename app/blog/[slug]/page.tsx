import { blogs } from "../data/blogs";

// 1. Define the type to fix the "red line"
interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost({ params }: PageProps) {
  // 2. Await the params object (Required in Next.js 15)
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // 3. Match the slug against your data keys
  const blog = blogs[slug as keyof typeof blogs];

  if (!blog) {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h1>Blog Not Found</h1>
        <p>Slug received: <strong>{slug}</strong></p>
      </div>
    );
  }

  return (
    <main style={{ padding: 40, maxWidth: 800, margin: "auto", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: 36, marginBottom: 10 }}>{blog.title}</h1>
      <p style={{ color: "#555", marginBottom: 20 }}>
        {blog.author} | {blog.date}
      </p>
      <p style={{ fontSize: 18 }}>{blog.content}</p>
    </main>
  );
}