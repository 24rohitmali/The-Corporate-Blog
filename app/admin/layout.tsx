"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const router = useRouter();

  const handleLogout = () => {

    localStorage.removeItem("tcb_logged_in");
    localStorage.removeItem("role");

    router.push("/login");

  };

  return (

    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <aside
        style={{
          width: "230px",
          background: "#bfe7f7",
          color: "#fff",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >

        <div>

          <h2 style={{ marginBottom: "30px" }}>Admin Panel</h2>

          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >

            <Link href="/admin/dashboard">Dashboard</Link>

            <Link href="/admin/posts">Blogs</Link>

            <Link href="/admin/posts/create">Create Blog</Link>

            {/* NEW BUTTON ADDED */}
            <Link href="/admin/my-blogs">Admin Blogs</Link>

            <Link href="/admin/authors">Authors</Link>

            <Link href="/admin/users">Users</Link>

          </nav>

        </div>

        {/* Logout Button */}

        <button
          onClick={handleLogout}
          style={{
            marginTop: "40px",
            padding: "10px",
            background: "red",
            border: "none",
            color: "white",
            cursor: "pointer",
            borderRadius: "6px"
          }}
        >
          Logout
        </button>

      </aside>

      {/* Main Content */}

      <main
        style={{
          flex: 1,
          padding: "30px",
          background: "#f4f6f8",
        }}
      >
        {children}
      </main>

    </div>

  );
}