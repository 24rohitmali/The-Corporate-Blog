"use client";

import Link from "next/link";

export default function PostTable({posts}:{posts:any[]}){

  return(

    <table border={1} cellPadding={10} width="100%">

      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Date</th>
          <th>Likes</th>
          <th>Comments</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {posts.map((p)=>(

          <tr key={p.id}>

            <td>{p.title}</td>
            <td>{p.author}</td>
            <td>{p.createdAt}</td>
            <td>{p.reactions?.like || 0}</td>
            <td>{p.comments?.length || 0}</td>

            <td>

              <Link href={`/admin/posts/${p.id}`}>
                Edit
              </Link>

            </td>

          </tr>

        ))}

      </tbody>

    </table>
  )
}