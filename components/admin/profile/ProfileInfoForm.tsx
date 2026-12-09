// src/components/admin/profile/ProfileInfoForm.tsx
"use client";

import { useState } from "react";
import styles from "./ProfileInfoForm.module.css";

export default function ProfileInfoForm() {
  const [username, setUsername] = useState("Ali Raza");
  const [email, setEmail] = useState("ali.raza@agriadmin.com");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!username.trim() || !email.trim()) {
      setMessage({ type: "error", text: "Name and Email are required." });
      return;
    }

    setIsSaving(true);
    // TODO: API Call to save info
    setTimeout(() => {
      setIsSaving(false);
      setMessage({ type: "success", text: "Profile info updated successfully!" });
    }, 1000);
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Basic Information</h2>
        <p className={styles.cardSubtitle}>Update your account's basic information.</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Full Name / Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={styles.input}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
            />
          </div>
        </div>

        {message.text && (
          <div className={`${styles.message} ${message.type === "success" ? styles.success : styles.error}`}>
            {message.text}
          </div>
        )}

        <div className={styles.actions}>
          <button type="submit" className={styles.saveBtn} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
