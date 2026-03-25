"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  slug: string;
  image?: string | null;
};

export default function EditBlog() {

  const router = useRouter();
  const params = useParams();

  const id = Number(params.id);

  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {

    const stored = localStorage.getItem("tcb_blog_posts");

    if (!stored) return;

    const posts: Post[] = JSON.parse(stored);

    const found = posts.find((p) => p.id === id);

    if (found) setPost(found);

  }, [id]);

  const handleSave = () => {

    const stored = localStorage.getItem("tcb_blog_posts");

    if (!stored || !post) return;

    const posts: Post[] = JSON.parse(stored);

    const updated = posts.map((p) =>
      p.id === id ? post : p
    );

    localStorage.setItem("tcb_blog_posts", JSON.stringify(updated));

    alert("Blog updated!");

    router.push("/admin/my-blogs");

  };

  if (!post) return <div style={{ padding: 30 }}>Loading...</div>;

  return (
    <div style={{ padding: 30 }}>

      <h2>Edit Blog</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

        <input
          value={post.title}
          onChange={(e) =>
            setPost({ ...post, title: e.target.value })
          }
        />

        <textarea
          rows={10}
          value={post.content}
          onChange={(e) =>
            setPost({ ...post, content: e.target.value })
          }
        />

        <button onClick={handleSave}>
          Save Changes
        </button>

      </div>

    </div>
  );
}