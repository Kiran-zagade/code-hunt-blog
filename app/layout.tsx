import "./globals.css";
import Link from "next/link";
export const metadata={
  title:"CodeHunt",
  description:"coding blogs and tutorials",
  icons:{
    icon:"favicon.ico",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (

    <html lang="en">
      <body>
        {/* This is your previous style Navbar */}
        <nav style={{ 
          display: "flex", 
          gap: "20px", 
          padding: "20px", 
          background: "#333", 
          color: "#fff",
          alignItems: "center" 
        }}>
          <b style={{ fontSize: "20px", marginRight: "auto" }}>Code Hunter</b>
          <Link href="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
          <Link href="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link>
          <Link href="/blog" style={{ color: "#fff", textDecoration: "none" }}>Blog</Link>
          <Link href="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}