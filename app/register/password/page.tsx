"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPassword() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // ✅ get data from correct key
    const data = JSON.parse(localStorage.getItem("tcb_register_user") || "{}");

    if (!data.email) {
      alert("Registration data missing. Please register again.");
      router.push("/register");
      return;
    }

    const finalUser = {
      ...data,
      password,
      role: data.role.toUpperCase(), // normalize role
    };

    // ✅ Save users array
    const storedUsers = localStorage.getItem("tcb_users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    // check if user already exists
    const exists = users.some((u: any) => u.email === finalUser.email);
    if (exists) {
      alert("User with this email already exists.");
      return;
    }

    users.push(finalUser);
    localStorage.setItem("tcb_users", JSON.stringify(users));

    // ✅ cleanup temp registration
    localStorage.removeItem("tcb_register_user");

    alert("Registration successful");

    router.push("/login");
  };

  return (
    <main className="tcb-auth-page">
      <div className="tcb-auth-card">
        <h1 className="tcb-auth-title">Create Password</h1>

        <div className="tcb-auth-form">
          <input
            className="tcb-auth-input"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            className="tcb-auth-input"
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <br />
          <button className="tcb-auth-button" onClick={handleRegister}>
            Register
          </button>
        </div>
      </div>
    </main>
  );
}