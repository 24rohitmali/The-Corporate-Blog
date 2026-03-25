"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function AuthorPosts() {

  const params = useParams();
  const router = useRouter();

  const authorId = decodeURIComponent(params.id as string);

  const [posts,setPosts] = useState<any[]>([]);

  useEffect(()=>{

    const storedPosts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const filtered =
      storedPosts.filter((p:any)=>p.author === authorId);

    setPosts(filtered);

  },[authorId]);


  const deletePost = (postId:number)=>{

    const confirmDelete = confirm("Delete this blog?");

    if(!confirmDelete) return;

    const storedPosts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const updated =
      storedPosts.filter((p:any)=>p.id !== postId);

    localStorage.setItem(
      "tcb_blog_posts",
      JSON.stringify(updated)
    );

    setPosts(posts.filter(p => p.id !== postId));

  };


  return(

    <div style={{padding:"30px"}}>

      <h1>Author: {authorId}</h1>

      <p>Total Posts: {posts.length}</p>

      {posts.length === 0 && (
        <p>No blog yet posted</p>
      )}

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",
          gap:20,
          marginTop:20
        }}
      >

        {posts.map(post => (

          <div
            key={post.id}
            style={{
              border:"1px solid #ddd",
              padding:15,
              borderRadius:8,
              background:"white"
            }}
          >

            {/* AUTHOR */}

            <p style={{fontWeight:"bold"}}>
              {post.author}
            </p>

            {/* BLOG TITLE */}

            <h3>{post.title}</h3>

            {/* IMAGE */}

            {post.image && (

              <img
                src={post.image}
                style={{
                  width:"100%",
                  height:150,
                  objectFit:"cover",
                  borderRadius:6
                }}
              />

            )}

            {/* SHORT CONTENT */}

            <p style={{marginTop:10}}>
              {post.content?.slice(0,100)}...
            </p>

            {/* DATE */}

            <p style={{fontSize:13,color:"gray"}}>
              {post.date}
            </p>

            {/* VIEW BLOG */}

            <button
              onClick={() =>
                router.push(`/admin/posts/${post.slug}`)
              }
              style={{
                marginTop:10,
                background:"#111",
                color:"white",
                border:"none",
                padding:"6px 10px",
                cursor:"pointer",
                marginRight:10
              }}
            >
              View Blog
            </button>

            {/* DELETE BLOG */}

            <button
              onClick={()=>deletePost(post.id)}
              style={{
                marginTop:10,
                background:"red",
                color:"white",
                border:"none",
                padding:"6px 10px",
                cursor:"pointer"
              }}
            >
              Delete Blog
            </button>

            {/* STATS */}

            <div style={{marginTop:10,fontSize:14}}>

              ❤️ {post.reactions?.like || 0}

              &nbsp;&nbsp;

              💬 {post.comments?.length || 0}

              &nbsp;&nbsp;

              🔗 {post.shares || 0}

              &nbsp;&nbsp;

              🚩 {post.reports || 0}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}