"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import BlogPostCard from "../../components/BlogPostCard";
import SettingsIcon from "../../components/SettingsIcon";
import SettingsModal from "../../components/SettingsModal";
import SettingsPanel from "../../components/SettingsPanel";

type BlogPost = {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  slug: string;

  reactions?: {
    like: number;
  };

  likedBy?: string[];

  comments?: {
    user: string;
    text: string;
  }[];

  bookmarkedBy?: string[];
  shares?: number;
  reports?: number;
};

const defaultSettings = {
  layout: "grid",
  postWidth: "normal",
  highContrast: false,
};

export default function BlogPage() {

  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);

  const [commentOpen, setCommentOpen] = useState<{ [key: number]: boolean }>({});
  const [shareOpen, setShareOpen] = useState<{ [key: number]: boolean }>({});
  const [commentInput, setCommentInput] = useState<{ [key: number]: string }>({});

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>([]);
  const [sortBy, setSortBy] = useState("date");

  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 10;

  const currentUser = "DemoUser";

  useEffect(() => {
    const stored = localStorage.getItem("tcb_blog_posts");

    if (stored) {
      const parsed = JSON.parse(stored);
      setBlogs(parsed);
      setFilteredBlogs(parsed);
    }
  }, []);

  const updateLocalStorage = (updatedBlogs: BlogPost[]) => {
    setBlogs(updatedBlogs);
    setFilteredBlogs(updatedBlogs);
    localStorage.setItem("tcb_blog_posts", JSON.stringify(updatedBlogs));
  };

  const handleLogout = () => {
    localStorage.removeItem("tcb_user");
    router.push("/login");
  };

  const handleSearch = () => {

    const result = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredBlogs(result);
    setCurrentPage(1);
  };

  const handleSort = (type: string) => {

    let sorted = [...filteredBlogs];

    if (type === "date") {
      sorted.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }

    if (type === "likes") {
      sorted.sort(
        (a, b) => (b.reactions?.like || 0) - (a.reactions?.like || 0)
      );
    }

    if (type === "shares") {
      sorted.sort((a, b) => (b.shares || 0) - (a.shares || 0));
    }

    if (type === "comments") {
      sorted.sort(
        (a, b) => (b.comments?.length || 0) - (a.comments?.length || 0)
      );
    }

    setSortBy(type);
    setFilteredBlogs(sorted);
  };

  const indexOfLast = currentPage * blogsPerPage;
  const indexOfFirst = indexOfLast - blogsPerPage;

  const currentBlogs = filteredBlogs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const handleLike = (id: number) => {

    const updated = blogs.map((blog) => {

      if (blog.id === id) {

        blog.reactions = blog.reactions || { like: 0 };

        if (!blog.likedBy?.includes(currentUser)) {
          blog.reactions.like += 1;

          blog.likedBy = blog.likedBy || [];
          blog.likedBy.push(currentUser);
        }
      }

      return blog;

    });

    updateLocalStorage(updated);

  };

  const toggleComment = (id: number) => {

    setCommentOpen({
      ...commentOpen,
      [id]: !commentOpen[id],
    });

  };

  const addComment = (id: number) => {

    const text = commentInput[id];

    if (!text) return;

    const updated = blogs.map((blog) => {

      if (blog.id === id) {

        blog.comments = blog.comments || [];

        blog.comments.push({
          user: currentUser,
          text: text,
        });

      }

      return blog;

    });

    setCommentInput({ ...commentInput, [id]: "" });

    updateLocalStorage(updated);

  };

  const toggleShare = (id: number) => {

    setShareOpen({
      ...shareOpen,
      [id]: !shareOpen[id],
    });

  };

  const shareTo = (id: number, platform: string) => {

    const url = window.location.href;

    let shareUrl = "";

    if (platform === "twitter") {
      shareUrl = `https://twitter.com/intent/tweet?url=${url}`;
    }

    if (platform === "linkedin") {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    }

    if (platform === "whatsapp") {
      shareUrl = `https://wa.me/?text=${url}`;
    }

    window.open(shareUrl, "_blank");

    const updated = blogs.map((blog) => {

      if (blog.id === id) {
        blog.shares = (blog.shares || 0) + 1;
      }

      return blog;

    });

    updateLocalStorage(updated);

  };

  const handleReport = (id: number) => {

    const updated = blogs.map((blog) => {

      if (blog.id === id) {
        blog.reports = (blog.reports || 0) + 1;
      }

      return blog;

    });

    updateLocalStorage(updated);

  };

  const viewBlog = (slug: string) => {
    router.push(`/blog/${slug}`);
  };

  return (

    <div
      className={`tcb-blog-layout ${settings.layout} ${settings.highContrast ? "contrast" : ""}`}
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
      }}
    >

      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px"
        }}
      >
        <button onClick={handleLogout}>Logout</button>
      </div>

      <SettingsIcon onClick={() => setSettingsOpen(true)} />

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)}>

        <SettingsPanel onChange={setSettings} />

      </SettingsModal>

      <main
        className={`tcb-blog-main ${settings.postWidth}`}
        style={{
          maxWidth: "900px",
          width: "100%",
          margin: "0 auto",
          paddingLeft: "40px"
        }}
      >

        <div style={{ marginBottom: "20px" }}>

          <input
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
          >
            <option value="date">Sort by Date</option>
            <option value="likes">Most Liked</option>
            <option value="shares">Most Shared</option>
            <option value="comments">Most Commented</option>
          </select>

        </div>

        <div className={`blog-container ${settings.layout}`}>

          {currentBlogs.map((post) => (

            <div key={post.id} className="blog-card">

              <BlogPostCard post={post} />

              <div style={{ marginTop: "10px" }}>
                ❤️ {post.reactions?.like || 0} &nbsp;
                💬 {post.comments?.length || 0} &nbsp;
                🔗 {post.shares || 0} &nbsp;
                🚩 {post.reports || 0}
              </div>

              <div style={{ marginTop: "10px" }}>

                <button onClick={() => handleLike(post.id)}>
                  Like
                </button>

                <button onClick={() => toggleComment(post.id)}>
                  Comment
                </button>

                <button onClick={() => toggleShare(post.id)}>
                  Share
                </button>

                <button onClick={() => handleReport(post.id)}>
                  🚩 Report
                </button>

              </div>

              {commentOpen[post.id] && (

                <div style={{ marginTop: "10px" }}>

                  <div>

                    {post.comments?.map((c, i) => (

                      <div key={i}>
                        <b>{c.user}</b>: {c.text}
                      </div>

                    ))}

                  </div>

                  <input
                    placeholder="Write comment..."
                    value={commentInput[post.id] || ""}
                    onChange={(e) =>
                      setCommentInput({
                        ...commentInput,
                        [post.id]: e.target.value,
                      })
                    }
                  />

                  <button onClick={() => addComment(post.id)}>
                    Post
                  </button>

                </div>

              )}

              {shareOpen[post.id] && (

                <div style={{ marginTop: "10px" }}>

                  <button onClick={() => shareTo(post.id, "twitter")}>
                    Twitter
                  </button>

                  <button onClick={() => shareTo(post.id, "linkedin")}>
                    LinkedIn
                  </button>

                  <button onClick={() => shareTo(post.id, "whatsapp")}>
                    WhatsApp
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>

        <div style={{ marginTop: "30px" }}>

          {Array.from({ length: totalPages }, (_, i) => (

            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              style={{
                margin: "5px",
                fontWeight: currentPage === i + 1 ? "bold" : "normal"
              }}
            >
              {i + 1}
            </button>

          ))}

        </div>

      </main>

    </div>

  );

}