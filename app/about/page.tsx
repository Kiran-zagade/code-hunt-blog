export default function AboutPage() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto", lineHeight: "1.8" }}>
      {/* Header Section */}
      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>About Code Hunter</h1>
        <p style={{ color: "#666", fontSize: "20px" }}>
          Hunting for the best code practices, one blog at a time.
        </p>
      </section>

      {/* Content Section */}
      <section style={{ backgroundColor: "#f9f9f9", padding: "30px", borderRadius: "12px", border: "1px solid #eee" }}>
        <h2 style={{ color: "#333" }}>Our Mission</h2>
        <p>
          Welcome to <strong>Code Hunter</strong>! This platform was built to help developers 
          navigate the complex world of modern web development. Whether you are just starting 
          with JavaScript or looking to master Backend architectures, we provide 
          structured roadmaps and clear explanations.
        </p>

        <h2 style={{ color: "#333", marginTop: "30px" }}>About the Creator</h2>
        <p>
          Hi, I'm <strong>Kiran Zagade</strong>. I am a passionate developer focused on 
          building scalable web applications using Next.js and React. I created Code Hunter 
          to document my learning journey and share high-quality technical content with the 
          developer community.
        </p>
      </section>

      {/* Tech Stack Section (Interviewers love this!) */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ textAlign: "center" }}>Built With</h2>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", 
          gap: "15px", 
          marginTop: "20px" 
        }}>
          {[ "Next.js 15", "React", "TypeScript", "Tailwind CSS", "API Routes" ].map((tech) => (
            <div key={tech} style={{ 
              padding: "10px", 
              textAlign: "center", 
              border: "1px solid #ddd", 
              borderRadius: "20px",
              fontSize: "14px",
              background: "#fff"
            }}>
              {tech}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}