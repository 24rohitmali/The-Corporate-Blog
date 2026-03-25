"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function UserDetails() {

  const params = useParams();
  const userId = params.id;

  const [user,setUser] = useState<any>(null);
  const [posts,setPosts] = useState<any[]>([]);

  useEffect(()=>{

    const storedUsers =
      JSON.parse(localStorage.getItem("tcb_users") || "[]");

    const storedPosts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const foundUser =
      storedUsers.find((u:any)=>u.email === userId);

    setUser(foundUser);

    const userPosts =
      storedPosts.filter((p:any)=>p.author === userId);

    setPosts(userPosts);

  },[userId]);



  if(!user) return <p>User not found</p>;



  return(

    <div>

      <h1>User Details</h1>

      <p>Email: {user.email}</p>

      <p>Role: {user.role}</p>

      <p>Total Posts: {posts.length}</p>



      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fill,250px)",
          gap:20,
          marginTop:20
        }}
      >

        {posts.map(post=>(

          <div
            key={post.id}
            style={{
              border:"1px solid #ddd",
              padding:15,
              borderRadius:8
            }}
          >

            {post.image && (

              <img
                src={post.image}
                style={{
                  width:"100%",
                  height:150,
                  objectFit:"cover"
                }}
              />

            )}

            <h3>{post.title}</h3>

            <p>{post.date}</p>

          </div>

        ))}

      </div>

    </div>

  );

}