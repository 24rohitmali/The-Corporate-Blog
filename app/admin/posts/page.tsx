"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type BlogPost = {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  slug: string;
  image?: string;
  reactions?: { like: number };
  comments?: { user: string; text: string }[];
  shares?: number;
  reports?: number;
};

export default function AdminPostsPage() {
  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");

  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 20;

  // ✅ For modal/view blog
  const [viewingBlog, setViewingBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tcb_blog_posts");
    if (stored) {
      const parsed = JSON.parse(stored);
      setBlogs(parsed);
      setFilteredBlogs(parsed);
    }
  }, []);

  /* SEARCH */
  const handleSearch = () => {
    const result = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(result);
    setCurrentPage(1);
  };

  /* SORT */
  const handleSort = (type: string) => {
    let sorted = [...filteredBlogs];
    if (type === "date") {
      sorted.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }
    if (type === "author") {
      sorted.sort((a, b) => a.author.localeCompare(b.author));
    }
    if (type === "likes") {
      sorted.sort((a, b) => (b.reactions?.like || 0) - (a.reactions?.like || 0));
    }
    if (type === "comments") {
      sorted.sort(
        (a, b) => (b.comments?.length || 0) - (a.comments?.length || 0)
      );
    }
    if (type === "shares") {
      sorted.sort((a, b) => (b.shares || 0) - (a.shares || 0));
    }
    if (type === "reports") {
      sorted.sort((a, b) => (b.reports || 0) - (a.reports || 0));
    }

    setSortBy(type);
    setFilteredBlogs(sorted);
  };

  /* DELETE BLOG */
  const handleDelete = (id: number) => {
    const confirmDelete = confirm("Delete this blog?");
    if (!confirmDelete) return;

    const updatedBlogs = blogs.filter((blog) => blog.id !== id);
    localStorage.setItem("tcb_blog_posts", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);
    setFilteredBlogs(updatedBlogs);
  };

  /* PAGINATION */
  const indexOfLast = currentPage * blogsPerPage;
  const indexOfFirst = indexOfLast - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  return (
    <div style={{ padding: "30px" }}>
      <h1>All Blogs</h1>

      {/* Search + Sort */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "25px" }}>
        <input
          placeholder="Search blog..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="author">Sort by Author</option>
          <option value="likes">Most Liked</option>
          <option value="comments">Most Commented</option>
          <option value="shares">Most Shared</option>
          <option value="reports">Most Reported</option>
        </select>
      </div>

      {/* BLOG GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
          gap: "20px",
        }}
      >
        {currentBlogs.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              background: "white",
            }}
          >
            <p>
              <b>{post.author}</b>
            </p>
            <h3>{post.title}</h3>

            {post.image && (
              <img
                src={post.image}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              />
            )}

            <p>{post.content.slice(0, 120)}...</p>
            <p style={{ color: "gray", fontSize: "13px" }}>{post.date}</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                onClick={() => setViewingBlog(post)}
                style={{
                  padding: "8px",
                  background: "#111",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                View Blog
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                style={{
                  padding: "8px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>

            <div style={{ marginTop: "10px" }}>
              ❤️ {post.reactions?.like || 0} &nbsp;&nbsp;
              💬 {post.comments?.length || 0} &nbsp;&nbsp;
              🔗 {post.shares || 0} &nbsp;&nbsp;
              🚩 {post.reports || 0}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "30px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              margin: "5px",
              fontWeight: currentPage === i + 1 ? "bold" : "normal",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* ✅ VIEW BLOG MODAL */}
      {viewingBlog && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              width: "90%",
              maxWidth: "700px",
              background: "white",
              borderRadius: "10px",
              padding: "20px",
              maxHeight: "90%",
              overflowY: "auto",
            }}
          >
            <h2>{viewingBlog.title}</h2>
            <p>
              <b>Author:</b> {viewingBlog.author}
            </p>
            <p>
              <b>Date:</b> {viewingBlog.date}
            </p>

            {viewingBlog.image && (
              <img
                src={viewingBlog.image}
                style={{
                  width: "100%",
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  marginBottom: "10px",
                }}
              />
            )}

            <p>{viewingBlog.content}</p>

            <div style={{ marginTop: "15px" }}>
              ❤️ {viewingBlog.reactions?.like || 0} &nbsp;&nbsp;
              💬 {viewingBlog.comments?.length || 0} &nbsp;&nbsp;
              🔗 {viewingBlog.shares || 0} &nbsp;&nbsp;
              🚩 {viewingBlog.reports || 0}
            </div>

            <hr style={{ margin: "15px 0" }} />

            <h3>Comments</h3>
            {viewingBlog.comments && viewingBlog.comments.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0 }}>
                {viewingBlog.comments.map((c, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "8px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    <b>{c.user}</b>: {c.text}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No comments yet.</p>
            )}

            <button
              onClick={() => setViewingBlog(null)}
              style={{
                marginTop: "15px",
                padding: "8px 12px",
                background: "#111",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}