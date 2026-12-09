// src/components/admin/skeletons/queries/QueriesFiltersSkeleton.tsx
import styles from "./skeleton.module.css";

export default function QueriesFiltersSkeleton() {
  return (
    <div className={styles.filtersWrapper}>
      {/* Search */}
      <div className={styles.skeletonBase} style={{ width: "100%", height: "44px", borderRadius: "var(--radius-full)" }} />
      
      {/* Tabs + Roles */}
      <div className={styles.filterRow}>
        <div className={styles.chipGroup}>
          <div className={styles.skeletonBase} style={{ width: "60px", height: "34px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "80px", height: "34px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "80px", height: "34px", borderRadius: "var(--radius-full)" }} />
        </div>
        <div className={styles.chipGroup}>
          <div className={styles.skeletonBase} style={{ width: "50px", height: "28px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "70px", height: "28px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "60px", height: "28px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "70px", height: "28px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "90px", height: "28px", borderRadius: "var(--radius-full)" }} />
        </div>
      </div>
    </div>
  );
}
