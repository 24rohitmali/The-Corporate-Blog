"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import "../styles/components/blog.css";

export default function Home() {
  const router = useRouter();

  const handleLoginClick = () => {
    router.push("/login");
  };

  return (
    <div
      className="welcome-page"
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh"
      }}
    >
      <button
        onClick={handleLoginClick}
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          padding: "8px 16px",
          borderRadius: "6px",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          zIndex: 1000
        }}
      >
        Login
      </button>

      <main
        className="tcb-blog-main tcb-main-centered center-content"
        style={{
          margin: "0 auto",
          textAlign: "center",
          maxWidth: "700px"
        }}
      >
        <h1 className="tcb-blog-title">Welcome to TCB Blog Platform</h1>

        <p className="tcb-blog-desc">
          This is your homepage. Visit the <Link href="/blog">Blog</Link> to get started.
        </p>

        <div className="tcb-blog-about">
          <strong>Features:</strong> A fast, SEO-optimized, and scalable platform designed for creators, editors, and readers.
          Publish, grow, and monetize your content effortlessly. Use the <Link href="/blog">Blog</Link> link above to explore.
        </div>
      </main>
    </div>
  );
}