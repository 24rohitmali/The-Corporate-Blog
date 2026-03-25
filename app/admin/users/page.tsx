"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function UsersPage() {

  const [users,setUsers] = useState<any[]>([]);
  const [posts,setPosts] = useState<any[]>([]);

  useEffect(()=>{

    const storedUsers =
      JSON.parse(localStorage.getItem("tcb_users") || "[]");

    const storedPosts =
      JSON.parse(localStorage.getItem("tcb_blog_posts") || "[]");

    setUsers(storedUsers);
    setPosts(storedPosts);

  },[]);



  const deleteUser = (email:string)=>{

    const filtered =
      users.filter(u => u.email !== email);

    localStorage.setItem(
      "tcb_users",
      JSON.stringify(filtered)
    );

    setUsers(filtered);

  };



  const getPostCount = (email:string)=>{

    return posts.filter(p => p.author === email).length;

  };



  return(

    <div>

      <h1>Users</h1>

      <p>Total Users: {users.length}</p>

      <table
        style={{
          width:"100%",
          marginTop:20,
          borderCollapse:"collapse"
        }}
      >

        <thead>

          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Delete</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user,index)=>(

            <tr key={index}>

              <td>{user.email}</td>

              <td>{user.role}</td>

              <td>{getPostCount(user.email)}</td>

              <td>

                <Link
                  href={`/admin/users/${user.email}`}
                >
                  View
                </Link>

              </td>

              <td>

                <button
                  onClick={()=>deleteUser(user.email)}
                  style={{
                    background:"red",
                    color:"white",
                    border:"none",
                    padding:"6px 10px",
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