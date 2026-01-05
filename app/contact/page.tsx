"use client";

import { useState } from "react";

export default function ContactPage() {
  // State to manage form feedback
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset(); // Clear the form
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <main style={{ padding: "60px 20px", maxWidth: "600px", margin: "auto" }}>
      <h1 style={{ fontSize: "36px", fontWeight: "800", textAlign: "center", marginBottom: "10px" }}>
        Contact <span style={{ color: "#0070f3" }}>Code Hunt</span>
      </h1>
      <p style={{ textAlign: "center", color: "#666", marginBottom: "40px" }}>
        Send me a message and I'll get back to you as soon as possible.
      </p>

      {status === "success" ? (
        <div style={{ 
          padding: "30px", 
          backgroundColor: "#e6f4ea", 
          borderRadius: "12px", 
          textAlign: "center",
          border: "1px solid #34a853"
        }}>
          <h2 style={{ color: "#1e4620" }}>✅ Message Sent!</h2>
          <p>Thank you for reaching out. Your details have been saved.</p>
          <button 
            onClick={() => setStatus("")} 
            style={{ marginTop: "15px", padding: "8px 16px", cursor: "pointer", borderRadius: "5px", border: "1px solid #34a853" }}
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>Full Name</label>
            <input 
              name="name" 
              type="text" 
              required 
              placeholder="Enter your name" 
              style={inputStyle} 
            />
          </div>

          <div style={fieldGroupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input 
              name="email" 
              type="email" 
              required 
              placeholder="name@example.com" 
              style={inputStyle} 
            />
          </div>

          <div style={fieldGroupStyle}>
            <label style={labelStyle}>How can I help?</label>
            <textarea 
              name="message" 
              required 
              rows={6} 
              placeholder="Write your message here..." 
              style={{ ...inputStyle, resize: "vertical" }} 
            />
          </div>

          <button 
            type="submit" 
            disabled={status === "sending"}
            style={{
              padding: "15px",
              backgroundColor: status === "sending" ? "#ccc" : "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: status === "sending" ? "not-allowed" : "pointer",
              transition: "0.2s"
            }}
          >
            {status === "sending" ? "Sending Details..." : "Submit Message"}
          </button>

          {status === "error" && (
            <p style={{ color: "red", textAlign: "center" }}>
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      )}
    </main>
  );
}

// Internal Styles
const fieldGroupStyle = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "8px",
};

const labelStyle = {
  fontSize: "14px",
  fontWeight: "600",
  color: "#333",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "16px",
  outlineColor: "#0070f3",
};