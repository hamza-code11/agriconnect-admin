// src/components/admin/users/UsersHeader.tsx
import styles from "./UsersHeader.module.css";

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default function UsersHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.titleArea}>
        <h2>Users Management</h2>
        <p>Manage all users (Farmers, Buyers, Labour, Machinery Owners) in one place.</p>
      </div>
      {/* <button className={styles.addBtn}>
        <PlusIcon /> Add User
      </button> */}
    </div>
  );
}

