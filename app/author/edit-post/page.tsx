"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  slug: string;
  image?: string | null;
  reactions?: { like: number };
  comments?: { user: string; text: string }[];
  shares?: number;
  reports?: number;
};

export default function EditPost() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("tcb_blog_posts");
    const allPosts: Post[] = stored ? JSON.parse(stored) : [];
    setPosts(allPosts);

    const post = allPosts.find((p) => p.id === id);

    if (post) {
      setTitle(post.title || "");
      setContent(post.content || "");
      setImage(post.image || null);
    } else {
      alert("Post not found!");
      router.push("/author/my-posts");
    }
  }, [id, router]);

  const updatePost = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Title and content cannot be empty!");
      return;
    }

    const updatedPosts = posts.map((p) =>
      p.id === id ? { ...p, title, content, image } : p
    );

    localStorage.setItem("tcb_blog_posts", JSON.stringify(updatedPosts));

    alert("Blog updated successfully");

    router.push("/author/my-posts");
  };

  /* Optional: Handle image change */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <button
        onClick={() => router.push("/author/my-posts")}
        style={{ marginBottom: 20 }}
      >
        ← Back
      </button>

      <h2>Edit Blog</h2>

      <form onSubmit={updatePost} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Blog title"
          style={{
            width: "100%",
            padding: 10,
            fontSize: 16,
          }}
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Blog content"
          style={{
            width: "100%",
            height: 200,
            padding: 10,
            fontSize: 14,
          }}
        />

        {image && (
          <img
            src={image}
            alt="Blog Image"
            style={{ width: 200, marginTop: 10, borderRadius: 6 }}
          />
        )}

        <input type="file" accept="image/*" onChange={handleImageChange} />

        <button
          type="submit"
          style={{
            padding: "10px 15px",
            background: "#111",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
            marginTop: 10,
          }}
        >
          Update Blog
        </button>
      </form>
    </div>
  );
}