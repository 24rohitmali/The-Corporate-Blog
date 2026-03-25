"use client";

import {useParams,useRouter} from "next/navigation";
import {useState,useEffect} from "react";

export default function EditPost(){

  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);

  const [title,setTitle] = useState("");
  const [content,setContent] = useState("");

  useEffect(()=>{

    const posts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const post = posts.find((p:any)=>p.id === id);

    if(post){
      setTitle(post.title);
      setContent(post.content);
    }

  },[id]);

  const update=()=>{

    const posts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const updated = posts.map((p:any)=>
      p.id === id ? {...p,title,content} : p
    );

    localStorage.setItem(
      "tcb_blog_posts",
      JSON.stringify(updated)
    );

    router.push("/admin/posts");

  };

  return(

    <div>

      <h1>Edit Post</h1>

      <input
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <textarea
        value={content}
        onChange={(e)=>setContent(e.target.value)}
      />

      <button onClick={update}>
        Update
      </button>

    </div>
  )
}