"use client"; // Required for useState and filtering

import { useState } from "react";
import Link from "next/link";

export default function BlogPage() {
  // 1. Your blog data
  const blogs = [
    { title: "How to Learn JavaScript in 2025", slug: "javascript-2025", desc: "A complete guide to JS." },
    { title: "React Basics Explained", slug: "react-basics", desc: "Hooks and Props simplified." },
    { title: "Backend Development Roadmap", slug: "backend-roadmap", desc: "Node.js and Databases." },
  ];

  // 2. State to store what the user types
  const [searchQuery, setSearchQuery] = useState("");

  // 3. Logic to filter blogs based on the title
  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ borderBottom: "2px solid #eee", paddingBottom: "10px" }}>All Blogs</h1>

      {/* --- Search Bar --- */}
      <div style={{ marginBottom: "30px", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Search blogs by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none"
          }}
        />
      </div>

      {/* --- Blog List --- */}
      <div>
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div key={blog.slug} style={{ 
              margin: "20px 0", 
              padding: "15px", 
              border: "1px solid #ddd", 
              borderRadius: "8px" 
            }}>
              <h2 style={{ margin: "0 0 10px 0" }}>{blog.title}</h2>
              <p style={{ color: "#666" }}>{blog.desc}</p>
              <Link href={`/blog/${blog.slug}`} style={{ color: "blue", fontWeight: "bold" }}>
                Read More →
              </Link>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#999", marginTop: "20px" }}>
            No blogs found matching "{searchQuery}"
          </p>
        )}
      </div>
    </main>
  );
}