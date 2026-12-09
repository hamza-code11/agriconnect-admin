// src/components/admin/skeletons/machinery/MachinerySkeleton.tsx
import styles from "./skeleton.module.css";

export default function MachinerySkeleton() {
  return (
    <div className={styles.container}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div className={styles.skeletonBase} style={{ width: "220px", height: "28px" }} />
        <div className={styles.skeletonBase} style={{ width: "300px", height: "14px" }} />
      </div>
      <div className={styles.skeletonBase} style={{ width: "100%", height: "48px", borderRadius: "var(--radius-full)" }} />
      <div className={styles.tabsRow}>
        <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
        <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
        <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
      </div>
      <div className={styles.tableWrapper}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={styles.tableRow}>
            <div className={styles.skeletonBase} style={{ width: "48px", height: "48px", borderRadius: "var(--radius-md)" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
              <div className={styles.skeletonBase} style={{ width: "150px", height: "14px" }} />
              <div className={styles.skeletonBase} style={{ width: "80px", height: "12px" }} />
            </div>
            <div className={styles.skeletonBase} style={{ width: "100px", height: "14px" }} />
            <div className={styles.skeletonBase} style={{ width: "80px", height: "22px", borderRadius: "var(--radius-full)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
