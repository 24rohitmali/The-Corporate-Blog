"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // ✅ added

type Comment = {
  user: string;
  text: string;
};

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  slug: string;
  image?: string | null;
  reactions?: { like: number };
  comments?: Comment[];
  shares?: number;
  reports?: number;
};

export default function AdminBlogs() {

  const router = useRouter(); // ✅ added

  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 18;

  const [viewingPost, setViewingPost] = useState<Post | null>(null);

  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  useEffect(() => {

    const stored = localStorage.getItem("tcb_blog_posts");

    if (stored) {

      const allPosts: Post[] = JSON.parse(stored);

      setPosts(allPosts);
      setFilteredPosts(allPosts);

    }

  }, []);

  const handleSearch = () => {

    const result = posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredPosts(result);
    setCurrentPage(1);

  };

  const handleSort = (type: string) => {

    let sorted = [...filteredPosts];

    if (type === "date") {

      sorted.sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );

    }

    if (type === "title") {

      sorted.sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    }

    setSortBy(type);
    setFilteredPosts(sorted);

  };

  const handleDelete = (id: number) => {

    const confirmDelete = confirm("Delete this blog?");

    if (!confirmDelete) return;

    const updated = posts.filter((p) => p.id !== id);

    localStorage.setItem(
      "tcb_blog_posts",
      JSON.stringify(updated)
    );

    setPosts(updated);
    setFilteredPosts(updated);

  };

  const handleEdit = (post: Post) => {

    setEditingPost(post);
    setEditTitle(post.title);
    setEditContent(post.content);

  };

  const saveEdit = () => {

    if (!editingPost) return;

    const updated = posts.map((p) => {

      if (p.id === editingPost.id) {

        return {
          ...p,
          title: editTitle,
          content: editContent
        };

      }

      return p;

    });

    localStorage.setItem(
      "tcb_blog_posts",
      JSON.stringify(updated)
    );

    setPosts(updated);
    setFilteredPosts(updated);
    setEditingPost(null);

  };

  /* PAGINATION */

  const indexLast = currentPage * postsPerPage;
  const indexFirst = indexLast - postsPerPage;

  const currentPosts =
    filteredPosts.slice(indexFirst, indexLast);

  const totalPages =
    Math.ceil(filteredPosts.length / postsPerPage);

  if (posts.length === 0) {

    return <div style={{ padding: 30 }}>No blogs found</div>;

  }

  return (

    <div style={{ padding: 30 }}>

      {/* ✅ BACK BUTTON ADDED */}

      <button
        onClick={() => router.push("/author/dashboard")}
        style={{
          marginBottom: 20,
          padding: "8px 14px",
          background: "#111",
          color: "white",
          borderRadius: 6,
          cursor: "pointer"
        }}
      >
        ← Back to Dashboard
      </button>

      <h2> Blogs </h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 25 }}>

        <input
          placeholder="Search blog..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        <button onClick={handleSearch}>
          Search
        </button>

        <select
          value={sortBy}
          onChange={(e) =>
            handleSort(e.target.value)
          }
        >
          <option value="date">Sort by Date</option>
          <option value="title">Sort by Title</option>
        </select>

      </div>

      {/* BLOG GRID */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill,minmax(280px,1fr))",
          gap: 20
        }}
      >

        {currentPosts.map((post) => (

          <div
            key={post.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 10,
              padding: 15,
              background: "white",
              boxShadow:
                "0 2px 6px rgba(0,0,0,0.1)"
            }}
          >

            {post.image && (

              <img
                src={post.image}
                alt={post.title}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 6
                }}
              />

            )}

            <h3 style={{ marginTop: 10 }}>
              {post.title}
            </h3>

            <p style={{ fontSize: 13 }}>
              By <b>{post.author}</b> | {post.date}
            </p>

            <p style={{ marginTop: 8 }}>
              {post.content.slice(0, 100)}...
            </p>

            <div style={{ display: "flex", gap: 8 }}>

              <button
                onClick={() => setViewingPost(post)}
              >
                View
              </button>

              <button
                onClick={() => handleEdit(post)}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(post.id)}
                style={{
                  background: "red",
                  color: "white"
                }}
              >
                Delete
              </button>

            </div>

            <div style={{ marginTop: 10 }}>

              ❤️ {post.reactions?.like || 0} &nbsp;
              💬 {post.comments?.length || 0} &nbsp;
              🔗 {post.shares || 0} &nbsp;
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
              fontWeight:
                currentPage === i + 1
                  ? "bold"
                  : "normal"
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
            zIndex: 1000
          }}
        >

          <div
            style={{
              background: "white",
              padding: 20,
              borderRadius: 10,
              width: "80%",
              maxWidth: 700,
              maxHeight: "90%",
              overflowY: "auto"
            }}
          >

            <h2>{viewingPost.title}</h2>

            <p>
              By <b>{viewingPost.author}</b> |{" "}
              {viewingPost.date}
            </p>

            {viewingPost.image && (

              <img
                src={viewingPost.image}
                alt={viewingPost.title}
                style={{
                  width: "100%",
                  marginTop: 10,
                  borderRadius: 6
                }}
              />

            )}

            <p style={{ marginTop: 15 }}>
              {viewingPost.content}
            </p>

            <hr style={{ margin: "20px 0" }} />

            <h3>Comments</h3>

            {viewingPost.comments &&
            viewingPost.comments.length > 0 ? (

              <ul style={{ listStyle: "none", padding: 0 }}>

                {viewingPost.comments.map((c, i) => (

                  <li
                    key={i}
                    style={{
                      borderBottom: "1px solid #eee",
                      padding: "8px 0"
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
              style={{ marginTop: 20 }}
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* EDIT MODAL */}

      {editingPost && (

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
            alignItems: "center"
          }}
        >

          <div
            style={{
              background: "white",
              padding: 20,
              borderRadius: 10,
              width: 500
            }}
          >

            <h2>Edit Blog</h2>

            <input
              value={editTitle}
              onChange={(e) =>
                setEditTitle(e.target.value)
              }
              style={{ width: "100%", marginBottom: 10 }}
            />

            <textarea
              rows={6}
              value={editContent}
              onChange={(e) =>
                setEditContent(e.target.value)
              }
              style={{ width: "100%" }}
            />

            <div style={{ marginTop: 10 }}>

              <button onClick={saveEdit}>
                Save
              </button>

              <button
                onClick={() => setEditingPost(null)}
                style={{ marginLeft: 10 }}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}