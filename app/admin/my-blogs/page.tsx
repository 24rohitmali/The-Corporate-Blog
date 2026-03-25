"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

export default function AdminBlogs() {

  const router = useRouter();

  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 18;

  const [viewType, setViewType] = useState<"grid" | "list">("grid");

  const [viewingPost, setViewingPost] = useState<Post | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tcb_blog_posts");
    if (stored) {
      const allPosts: Post[] = JSON.parse(stored);
      const adminPosts = allPosts.filter((post) => post.author === "Admin");
      setPosts(adminPosts);
      setFilteredPosts(adminPosts);
    }
  }, []);

  /* SEARCH */
  const handleSearch = () => {
    const result = posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPosts(result);
    setCurrentPage(1);
  };

  /* SORT */
  const handleSort = (type: string) => {
    let sorted = [...filteredPosts];

    if (type === "date") {
      sorted.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }

    if (type === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    setSortBy(type);
    setFilteredPosts(sorted);
  };

  /* DELETE */
  const handleDelete = (id: number) => {
    const confirmDelete = confirm("Delete this blog?");
    if (!confirmDelete) return;

    const updatedPosts = posts.filter((post) => post.id !== id);

    localStorage.setItem("tcb_blog_posts", JSON.stringify(updatedPosts));

    setPosts(updatedPosts);
    setFilteredPosts(updatedPosts);
  };

  /* PAGINATION */
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;

  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  if (posts.length === 0) {
    return <div style={{ padding: 30 }}>No blogs found.</div>;
  }

  return (
    <div style={{ padding: 30 }}>

      <h2>Admin Blogs</h2>

      {/* SEARCH + SORT + VIEW */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 25,
          flexWrap: "wrap",
        }}
      >
        <input
          placeholder="Search blog..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>

        <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="title">Sort by Title</option>
        </select>

        <button onClick={() => setViewType("grid")}>Grid</button>

        <button onClick={() => setViewType("list")}>List</button>
      </div>

      {/* BLOG GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            viewType === "grid"
              ? "repeat(auto-fill,minmax(320px,1fr))"
              : "1fr",
          gap: 20,
        }}
      >
        {currentPosts.map((post) => (
          <div
            key={post.id}
            style={{
              padding: 15,
              border: "1px solid #ccc",
              borderRadius: 8,
              background: "white",
            }}
          >
            <h3>{post.title}</h3>

            <p>
              By: {post.author} | {post.date}
            </p>

            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                style={{
                  width: "100%",
                  maxHeight: 180,
                  objectFit: "cover",
                  marginTop: 10,
                  borderRadius: 6,
                }}
              />
            )}

            <p style={{ marginTop: 10 }}>
              {post.content.slice(0, 120)}...
            </p>

            {/* BUTTONS */}
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button
                onClick={() => setViewingPost(post)}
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
                onClick={() =>
                  router.push(`/admin/posts/edit/${post.id}`)
                }
                style={{
                  padding: "8px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Edit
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

            {/* STATS */}
            <div style={{ marginTop: 10 }}>
              ❤️ {post.reactions?.like || 0} &nbsp;&nbsp;
              💬 {post.comments?.length || 0} &nbsp;&nbsp;
              🔗 {post.shares || 0} &nbsp;&nbsp;
              🚩 {post.reports || 0}
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div style={{ marginTop: 30 }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              margin: 5,
              padding: "6px 10px",
              fontWeight: currentPage === i + 1 ? "bold" : "normal",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* VIEW BLOG MODAL */}
      {viewingPost && (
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
              maxWidth: 700,
              background: "white",
              borderRadius: 10,
              padding: 20,
              maxHeight: "90%",
              overflowY: "auto",
            }}
          >
            <h2>{viewingPost.title}</h2>

            <p>
              <b>Author:</b> {viewingPost.author}
            </p>

            <p>
              <b>Date:</b> {viewingPost.date}
            </p>

            {viewingPost.image && (
              <img
                src={viewingPost.image}
                alt={viewingPost.title}
                style={{
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "cover",
                  borderRadius: 6,
                  marginBottom: 10,
                }}
              />
            )}

            <p>{viewingPost.content}</p>

            <div style={{ marginTop: 15 }}>
              ❤️ {viewingPost.reactions?.like || 0} &nbsp;&nbsp;
              💬 {viewingPost.comments?.length || 0} &nbsp;&nbsp;
              🔗 {viewingPost.shares || 0} &nbsp;&nbsp;
              🚩 {viewingPost.reports || 0}
            </div>

            <hr style={{ margin: "15px 0" }} />

            <h3>Comments</h3>

            {viewingPost.comments && viewingPost.comments.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0 }}>
                {viewingPost.comments.map((c, idx) => (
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
              onClick={() => setViewingPost(null)}
              style={{
                marginTop: 15,
                padding: "8px 12px",
                background: "#111",
                color: "white",
                border: "none",
                borderRadius: 5,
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