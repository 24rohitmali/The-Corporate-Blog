"use client";

import { useEffect, useState } from "react";

export default function CommentsPage() {
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/comments/my")
      .then(res => res.json())
      .then(data => setComments(data));
  }, []);

  return (
    <div>
      <h1>My Comments</h1>

      {comments.map(c => (
        <div key={c.id}>
          <p>{c.content}</p>
        </div>
      ))}
    </div>
  );
}