"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Author = {
  name: string;
  email: string;
  blogs: number;
};

export default function AuthorsPage(){

  const [authors,setAuthors] = useState<Author[]>([]);

  useEffect(()=>{

    const users =
      JSON.parse(localStorage.getItem("tcb_users") || "[]");

    const posts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    const authorBlogCount:Record<string,number> = {};

    posts.forEach((post:any)=>{

      const email = post.authorEmail;

      if(!authorBlogCount[email]){
        authorBlogCount[email] = 0;
      }

      authorBlogCount[email]++;

    });

    const authorList:Author[] = users.map((user:any)=>({

      name: user.name || "Author",
      email: user.email,
      blogs: authorBlogCount[user.email] || 0

    }));

    setAuthors(authorList);

  },[]);


  const deleteAuthor = (email:string)=>{

    const confirmDelete = confirm("Delete this author?");

    if(!confirmDelete) return;

    const users =
      JSON.parse(localStorage.getItem("tcb_users") || "[]");

    const updated =
      users.filter((u:any)=>u.email !== email);

    localStorage.setItem(
      "tcb_users",
      JSON.stringify(updated)
    );

    setAuthors(authors.filter(a => a.email !== email));

  };


  return(

    <div style={{padding:30}}>

      <h1>Authors</h1>

      <p>Total Authors: {authors.length}</p>

      <table
        style={{
          width:"100%",
          marginTop:20,
          borderCollapse:"collapse"
        }}
      >

        <thead>

          <tr style={{borderBottom:"1px solid #ccc"}}>

            <th style={{padding:10,textAlign:"left"}}>
              Author Name
            </th>

            <th style={{padding:10,textAlign:"left"}}>
              Email Address
            </th>

            <th style={{padding:10,textAlign:"center"}}>
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {authors.map((author,index)=>(

            <tr
              key={index}
              style={{borderBottom:"1px solid #eee"}}
            >

              {/* AUTHOR NAME */}

              <td style={{padding:10}}>
                {author.name}
              </td>

              {/* EMAIL */}

              <td style={{padding:10}}>
                {author.email}
              </td>

              {/* BLOG COUNT */}

              {/* ACTION */}

              <td style={{padding:10,textAlign:"center"}}>

                <Link
                  href={`/admin/authors/${encodeURIComponent(author.email)}`}
                  style={{
                    marginRight:10,
                    color:"blue"
                  }}
                >
                  View Blogs
                </Link>

                <button
                  onClick={()=>deleteAuthor(author.email)}
                  style={{
                    background:"red",
                    color:"white",
                    border:"none",
                    padding:"5px 10px",
                    cursor:"pointer"
                  }}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}