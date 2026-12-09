// src/components/admin/users/ViewUserModal.tsx
"use client";

import styles from "./ViewUserModal.module.css";
import type { User } from "./UsersTable";

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

type Props = {
  user: User | null;
  onClose: () => void;
};

export default function ViewUserModal({ user, onClose }: Props) {
  if (!user) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}><CloseIcon /></button>
        
        <div className={styles.header}>
          <img src={user.avatar} alt={user.name} className={styles.avatar} />
          <span className={styles.name}>{user.name}</span>
          <span className={styles.email}>{user.email}</span>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Phone</span>
            <span className={styles.detailValue}>{user.phone}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Role</span>
            <span className={styles.detailValue}>{user.role}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Joined Date</span>
            <span className={styles.detailValue}>{user.joinedDate}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Status</span>
            <span className={user.isActive ? styles.statusActive : styles.statusSuspended}>
              {user.isActive ? "Active" : "Suspended"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
