"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "USER") {
      router.push("/login");
      return;
    }

    setAuthorized(true);
  }, [router]);

  if (!authorized) return null;

  return (
    <main className="tcb-dashboard-main">
      <h1>User Dashboard</h1>

      <p>Welcome! Here you can explore blogs and manage your comments.</p>

      <div className="dashboard-actions">
        <button onClick={() => router.push("/user/blogs")}>
          View Blogs
        </button>

        <button onClick={() => router.push("/user/comments")}>
          My Comments
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            router.push("/login");
          }}
        >
          Logout
        </button>
      </div>
    </main>
  );
}
