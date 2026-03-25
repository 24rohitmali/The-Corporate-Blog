"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {

  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    bio: "",
    role: "USER", // ✅ NEW FIELD
    terms: false,
    privacy: false,
  });

  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleChange = (e: any) => {

    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });

    if (name === "terms" && checked) setShowTerms(false);
    if (name === "privacy" && checked) setShowPrivacy(false);
  };

  const handleNext = (e: any) => {
    e.preventDefault();

    // ✅ store registration data temporarily
    localStorage.setItem("tcb_register_user", JSON.stringify(form));

    router.push("/register/password");
  };

  return (

    <main className="tcb-auth-page">

      <div className="tcb-auth-card register-container">

        <h1 className="tcb-auth-title">
          Create Account
        </h1>

        <form onSubmit={handleNext} className="tcb-auth-form">

          <input
            className="tcb-auth-input"
            placeholder="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="tcb-auth-input"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            className="tcb-auth-input"
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
          />

          <input
            className="tcb-auth-input"
            placeholder="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            className="tcb-auth-input"
            placeholder="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
          />

          <div className="tcb-auth-grid">

            <input
              className="tcb-auth-input"
              placeholder="City"
              name="city"
              value={form.city}
              onChange={handleChange}
            />

            <input
              className="tcb-auth-input"
              placeholder="State"
              name="state"
              value={form.state}
              onChange={handleChange}
            />

          </div>

          <input
            className="tcb-auth-input"
            placeholder="Country"
            name="country"
            value={form.country}
            onChange={handleChange}
          />

          <textarea
            className="tcb-auth-input tcb-auth-textarea"
            placeholder="Bio"
            name="bio"
            rows={3}
            value={form.bio}
            onChange={handleChange}
          />

          {/* ✅ ROLE SELECTOR ADDED */}

          <select
            className="tcb-auth-input"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="USER">Register as User</option>
            <option value="AUTHOR">Register as Author</option>
          </select>

          {/* TERMS */}

          <div className="tcb-auth-checkbox-row">

            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />

            <label>Accept Terms</label>

            <button
              type="button"
              className="tcb-auth-view"
              onClick={() => setShowTerms(!showTerms)}
            >
              View
            </button>

          </div>

          {showTerms && (

            <div className="tcb-auth-policy-box">

              <b>Terms & Conditions</b>

              <ul className="list-disc pl-5 space-y-1 mt-2">

                <li>Users must provide accurate registration information.</li>
                <li>Accounts are for personal use only.</li>
                <li>Users must not share login credentials.</li>
                <li>Posting illegal or harmful content is prohibited.</li>
                <li>Respect other users and avoid harassment.</li>
                <li>Copyrighted content requires permission.</li>
                <li>Spam or fraudulent activity is not allowed.</li>
                <li>The platform may suspend violating accounts.</li>
                <li>Users are responsible for their content.</li>
                <li>Terms may be updated periodically.</li>
                <li>Using the platform means accepting these rules.</li>

              </ul>

            </div>

          )}

          {/* PRIVACY */}

          <div className="tcb-auth-checkbox-row">

            <input
              type="checkbox"
              name="privacy"
              checked={form.privacy}
              onChange={handleChange}
            />

            <label>Accept Privacy Policy</label>

            <button
              type="button"
              className="tcb-auth-view"
              onClick={() => setShowPrivacy(!showPrivacy)}
            >
              View
            </button>

          </div>

          {showPrivacy && (

            <div className="tcb-auth-policy-box">

              <b>Privacy Policy</b>

              <ul className="list-disc pl-5 space-y-1 mt-2">

                <li>We collect basic information like name and email.</li>
                <li>Your data is used to create your account.</li>
                <li>Information is stored securely.</li>
                <li>Your data will not be sold to third parties.</li>
                <li>Cookies may improve user experience.</li>
                <li>Usage analytics help improve the platform.</li>
                <li>You may request account deletion.</li>
                <li>Password data is protected.</li>
                <li>Email may be used for service notifications.</li>
                <li>We follow data protection regulations.</li>
                <li>Policy updates may occur in the future.</li>

              </ul>

            </div>

          )}

          <button
            className="tcb-auth-button"
            type="submit"
          >
            Next
          </button>

        </form>

      </div>

    </main>

  );
}