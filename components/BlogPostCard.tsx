"use client";

import React, { useState } from "react";

export default function BlogPostCard({ post }: any) {
  const [viewing, setViewing] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const handleView = () => setViewing(true);
  const handleBack = () => setViewing(false);

  const handleLike = () => {
    setLiked(!liked);
    setMessage(liked ? "Like removed" : "Liked!");
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    setMessage(bookmarked ? "Bookmark removed" : "Bookmarked!");
  };

  const handleShare = () => {
    setShowShare(!showShare);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.origin + "/blog/" + post.slug);
    setMessage("Link copied!");
  };

  const handleReport = () => {
    setMessage("Post reported");
  };

  const handleComment = () => {
    if (!comment) return;
    setMessage("Comment added");
    setComment("");
  };

  if (viewing) {
    return (
      <article className="tcb-blog-post-card">
        <button className="tcb-back-btn" onClick={handleBack}>← Back</button>

        <h2 className="tcb-blog-post-title">{post.title}</h2>

        <div className="tcb-blog-post-meta">
          By {post.author} · {post.date}
        </div>

        {/* IMAGE IN FULL VIEW */}

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="tcb-blog-image"
            style={{
              width: "100%",
              marginTop: "12px",
              borderRadius: "8px"
            }}
          />
        )}

        <div className="tcb-blog-post-content">{post.content}</div>

        {message && <div className="tcb-action-message">{message}</div>}
      </article>
    );
  }

  return (
    <article className="tcb-blog-post-card">

      {/* TITLE */}

      <h2 className="tcb-blog-post-title">{post.title}</h2>

      {/* AUTHOR + DATE */}

      <div className="tcb-blog-post-meta">
        By {post.author} · {post.date}
      </div>

      {/* IMAGE (ONLY IF EXISTS) */}

      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="tcb-blog-image"
          style={{
            width: "100%",
            marginTop: "10px",
            borderRadius: "8px"
          }}
        />
      )}

      {/* SHORT CONTENT */}

      <p>{post.content.slice(0, 120)}...</p>

      {/* VIEW BUTTON */}

      <div className="tcb-post-actions">
        <button onClick={handleView}>👁️ View Blog</button>
      </div>

    </article>
  );
}