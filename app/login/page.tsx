"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Role = "user" | "author" | "admin";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("user");
  const [error, setError] = useState("");

  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ read all registered users
    const storedUsers = localStorage.getItem("tcb_users");
    if (!storedUsers) {
      setError("No account found. Please register.");
      return;
    }

    const users = JSON.parse(storedUsers);

    // ✅ find user with matching email & password
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    // ✅ normalize role for routing
    const normalizedRole = role.toUpperCase();

    // ✅ save logged in user
    localStorage.setItem(
      "tcb_logged_in",
      JSON.stringify({ email: user.email, role: normalizedRole })
    );

    // ✅ redirect based on role
    if (normalizedRole === "ADMIN") router.push("/admin/dashboard");
    else if (normalizedRole === "AUTHOR") router.push("/author/dashboard");
    else router.push("/blog");
  };

  return (
    <main
      className="login-page"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url('/images/loginpage.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div
        className="login-container"
        style={{
          background: "rgba(255,255,255,0.9)",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
        }}
      >
        <h1 className="tcb-auth-title">Login</h1>

        {error && <p className="tcb-login-error">{error}</p>}

        <form onSubmit={handleLogin} className="tcb-auth-form">
          <input
            className="tcb-auth-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="tcb-auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Role</label>

          <select
            className="tcb-auth-input"
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
          >
            <option value="user">User</option>
            <option value="author">Author</option>
            <option value="admin">Admin</option>
          </select>

          <button className="tcb-auth-button" type="submit">
            Login
          </button>
        </form>

        <br />

        <button
          className="tcb-auth-button"
          onClick={() => router.push("/register")}
        >
          Register
        </button>
      </div>
    </main>
  );
}