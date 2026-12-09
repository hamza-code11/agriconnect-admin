// src/components/admin/queries/QueriesHeader.tsx
import styles from "./QueriesHeader.module.css";

export default function QueriesHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.titleArea}>
        <h2>Support Queries</h2>
        <p>Manage all user complaints and issues in one place.</p>
      </div>
    </div>
  );
}
