import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "80px 20px", maxWidth: "900px", margin: "auto" }}>
      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "56px", fontWeight: "800", marginBottom: "20px", color: "#111" }}>
          Hunting for the <span style={{ color: "#0070f3" }}>Best Code</span>
        </h1>
        <p style={{ fontSize: "20px", color: "#666", marginBottom: "30px", lineHeight: "1.6" }}>
          Welcome to Code Hunter. I'm Kiran Zagade, and I write about modern web development, 
          Next.js tutorials, and backend roadmaps.
        </p>
        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link href="/blog" style={{
            padding: "15px 30px",
            backgroundColor: "#0070f3",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            Explore Blogs
          </Link>
          <Link href="/about" style={{
            padding: "15px 30px",
            backgroundColor: "#f0f0f0",
            color: "#333",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            Learn More
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section>
        <h2 style={{ fontSize: "28px", borderBottom: "2px solid #eee", paddingBottom: "10px" }}>
          Featured Topics
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "30px" }}>
          <div style={{ padding: "20px", background: "#f9f9f9", borderRadius: "12px" }}>
            <h3>🚀 Frontend Master</h3>
            <p style={{ color: "#666" }}>Deep dives into React, Tailwind CSS, and Next.js 15.</p>
          </div>
          <div style={{ padding: "20px", background: "#f9f9f9", borderRadius: "12px" }}>
            <h3>⚙️ Backend Systems</h3>
            <p style={{ color: "#666" }}>Building secure API routes and database structures.</p>
          </div>
        </div>
      </section>
    </main>
  );
}