"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type BlogPost = {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  slug: string;
  image?: string;
};

export default function AdminBlogView() {

  const params = useParams();
  const router = useRouter();

  const [blog, setBlog] = useState<BlogPost | null>(null);

  useEffect(() => {

    const stored = localStorage.getItem("tcb_blog_posts");

    if (!stored) return;

    const blogs: BlogPost[] = JSON.parse(stored);

    const found = blogs.find(
      (b) => b.slug === params.slug
    );

    if (found) setBlog(found);

  }, [params.slug]);

  if (!blog) return <div>Blog not found</div>;

  return (

    <div style={{ padding: "30px", maxWidth: "800px" }}>

      <h1>{blog.title}</h1>

      <p><b>{blog.author}</b></p>

      <p style={{ color: "gray" }}>{blog.date}</p>

      {blog.image && (

        <img
          src={blog.image}
          style={{
            width: "100%",
            marginTop: "20px",
            borderRadius: "8px"
          }}
        />

      )}

      <p style={{ marginTop: "20px" }}>
        {blog.content}
      </p>

      <button
        onClick={() => router.push("/admin/posts")}
        style={{
          marginTop: "30px",
          padding: "10px",
          background: "#111",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
      >
        Back
      </button>

    </div>

  );

}