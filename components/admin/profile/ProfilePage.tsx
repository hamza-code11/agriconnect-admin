// src/components/admin/profile/ProfilePage.tsx
"use client";

import ProfileInfoForm from "./ProfileInfoForm";
import ProfilePasswordForm from "./ProfilePasswordForm";
import styles from "./ProfilePage.module.css";

export default function ProfilePage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Profile</h1>
        <p className={styles.subtitle}>Manage your account settings and password.</p>
      </div>

      <div className={styles.content}>
        <ProfileInfoForm />
        <ProfilePasswordForm />
      </div>
    </div>
  );
}
