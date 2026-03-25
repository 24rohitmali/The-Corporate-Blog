"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {

  const [posts, setPosts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState(0);
  const [bookmarks, setBookmarks] = useState(0);
  const [reports, setReports] = useState(0);

  /* NEW STATES */

  const [deletedByAdmin, setDeletedByAdmin] = useState(0);
  const [deletedByAuthor, setDeletedByAuthor] = useState(0);

  useEffect(() => {

    const storedPosts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const storedUsers =
      JSON.parse(localStorage.getItem("tcb_users") || "[]");

    const deletedPosts =
      JSON.parse(localStorage.getItem("tcb_deleted_posts") || "[]");

    setPosts(storedPosts);
    setUsers(storedUsers);

    let likeCount = 0;
    let commentCount = 0;
    let bookmarkCount = 0;
    let reportCount = 0;

    let adminDeleteCount = 0;
    let authorDeleteCount = 0;

    storedPosts.forEach((post:any) => {

      likeCount += post.reactions?.like || 0;

      commentCount += post.comments?.length || 0;

      bookmarkCount += post.bookmarks || 0;

      reportCount += post.reports || 0;

    });

    /* COUNT DELETED POSTS */

    deletedPosts.forEach((post:any) => {

      if(post.deletedBy === "admin"){

        adminDeleteCount++;

      }

      if(post.deletedBy === "author"){

        authorDeleteCount++;

      }

    });

    setLikes(likeCount);
    setComments(commentCount);
    setBookmarks(bookmarkCount);
    setReports(reportCount);

    setDeletedByAdmin(adminDeleteCount);
    setDeletedByAuthor(authorDeleteCount);

  }, []);

  const authors =
    [...new Set(posts.map(p => p.author))];

  return (

    <div>

      <h1 style={{marginBottom:30}}>Admin Dashboard</h1>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
          gap:20
        }}
      >

        <Card title="Total blogs" value={posts.length} />

        <Card title="Total Authors" value={authors.length} />

        <Card title="Total Users" value={users.length} />

        <Card title="Total Likes" value={likes} />

        <Card title="Total Comments" value={comments} />

        <Card title="Bookmarks" value={bookmarks} />

        <Card title="Reports" value={reports} />

        {/* NEW CARDS */}

        <Card title="Deleted by Admin" value={deletedByAdmin} />

        <Card title="Deleted by Author" value={deletedByAuthor} />

      </div>

    </div>

  );
}

function Card({title,value}:{title:string,value:number}){

  return(

    <div
      style={{
        background:"white",
        padding:20,
        borderRadius:8,
        boxShadow:"0 2px 6px rgba(0,0,0,0.1)"
      }}
    >

      <h3 style={{fontSize:16,color:"#666"}}>{title}</h3>

      <p style={{fontSize:28,fontWeight:"bold"}}>{value}</p>

    </div>

  )
}