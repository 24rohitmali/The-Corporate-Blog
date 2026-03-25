"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  /* -------- NEW STATE FOR IMAGE -------- */
  const [image, setImage] = useState<string | null>(null);

  /* -------- HANDLE IMAGE UPLOAD -------- */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // get logged user role
    const role = localStorage.getItem("role") || "author";

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      author: role === "admin" ? "Admin" : "Author",
      date: new Date().toDateString(),
      slug: title.toLowerCase().replace(/\s+/g, "-"),

      /* -------- IMAGE ADDED -------- */
      image: image || null,

      reactions: {
        like: 0,
        love: 0,
        clap: 0,
      },
    };

    try {
      const storedPosts = localStorage.getItem("tcb_blog_posts");
      const existingPosts = storedPosts ? JSON.parse(storedPosts) : [];

      const updatedPosts = [newPost, ...existingPosts];

      localStorage.setItem("tcb_blog_posts", JSON.stringify(updatedPosts));
    } catch (err) {
      console.error("Error saving blog:", err);
    }

    // clear form
    setTitle("");
    setContent("");
    setImage(null);

    // force reload blog page
    router.push("/blog");
    router.refresh();
  };

  return (
    <div style={{ padding: 30 }}>

      {/* -------- BACK BUTTON ADDED AT TOP -------- */}

      <button
        onClick={() => router.push("/author/dashboard")}
        style={{
          marginBottom: 20,
          padding: "8px 14px",
          cursor: "pointer"
        }}
      >
        ← Back to Dashboard
      </button>

      <h2>Create Blog Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{
            width: "100%",
            padding: 10,
            marginBottom: 10,
          }}
        />

        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{
            width: "100%",
            height: 150,
            padding: 10,
          }}
        />

        <br />
        <br />

        {/* -------- IMAGE UPLOAD OPTION -------- */}

        <label style={{ display: "block", marginBottom: 10 }}>
          Add Image (optional)
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />

        {/* IMAGE PREVIEW */}
        {image && (
          <div style={{ marginTop: 10 }}>
            <img
              src={image}
              alt="preview"
              style={{
                width: "200px",
                borderRadius: "6px",
              }}
            />
          </div>
        )}

        <br />
        <br />

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          Publish Blog
        </button>
      </form>
    </div>
  );
}