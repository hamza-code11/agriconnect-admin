// src/components/admin/skeletons/farmers/FarmersFiltersSkeleton.tsx
import styles from "./skeleton.module.css";

export default function FarmersFiltersSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      {/* Search Bar */}
      <div className={styles.skeletonBase} style={{ width: "100%", height: "44px", borderRadius: "var(--radius-full)" }} />
      
      {/* Tabs */}
      <div className={styles.tabsRow}>
        <div className={`${styles.tab} ${styles.skeletonBase}`} />
        <div className={`${styles.tab} ${styles.skeletonBase}`} />
      </div>
    </div>
  );
}
