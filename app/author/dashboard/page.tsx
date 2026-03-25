"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthorDashboard() {

  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {

    const storedUser = localStorage.getItem("tcb_logged_in");

    if (!storedUser) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (parsedUser.role !== "AUTHOR") {
      router.push("/login");
      return;
    }

    setUser(parsedUser);

  }, [router]);

  if (!user) return null;

  return (

    <main
      className="tcb-dashboard-main"
      style={{ paddingLeft: "40px" }}
    >

      {/* HEADER */}

      <div className="dashboard-header">

        <h1>Author Dashboard</h1>

        <p className="dashboard-welcome">
          Welcome <strong>{user.email}</strong>
        </p>

        <p className="dashboard-desc">
          Create and manage your blog posts.
        </p>

      </div>


      {/* DASHBOARD ACTIONS */}

      <div className="dashboard-actions">

        {/* CREATE BLOG CARD */}

        <div
          className="dashboard-card"
          onClick={() => router.push("/author/create-post")}
        >

          <div className="dashboard-icon">✍️</div>

          <h3>Create Blog</h3>

          <p>
            Write and publish a new blog post.
          </p>

        </div>


        {/* MY BLOGS CARD */}

        <div
          className="dashboard-card"
          onClick={() => router.push("/author/my-posts")}
        >

          <div className="dashboard-icon">📚</div>

          <h3>My Blogs</h3>

          <p>
            View and manage your published posts.
          </p>

        </div>


        {/* LOGOUT CARD */}

        <div
          className="dashboard-card logout-card"
          onClick={() => {
            localStorage.removeItem("tcb_logged_in");
            router.push("/login");
          }}
        >

          <div className="dashboard-icon">🚪</div>

          <h3>Logout</h3>

          <p>
            Sign out of your account.
          </p>

        </div>

      </div>

    </main>

  );

}