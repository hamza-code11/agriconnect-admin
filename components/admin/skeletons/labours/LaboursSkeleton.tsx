// src/components/admin/skeletons/labours/LaboursSkeleton.tsx
import styles from "./skeleton.module.css";

export default function LaboursSkeleton() {
  return (
    <div className={styles.container}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div className={styles.skeletonBase} style={{ width: "180px", height: "28px" }} />
        <div className={styles.skeletonBase} style={{ width: "280px", height: "14px" }} />
      </div>

      <div className={styles.tableWrapper}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-md)",
              padding: "var(--spacing-md)",
              borderBottom: "1px solid var(--border-light)",
            }}
          >
            <div className={styles.skeletonBase} style={{ width: "40px", height: "40px", borderRadius: "var(--radius-full)" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
              <div className={styles.skeletonBase} style={{ width: "160px", height: "14px" }} />
              <div className={styles.skeletonBase} style={{ width: "200px", height: "12px" }} />
            </div>
            <div className={styles.skeletonBase} style={{ width: "100px", height: "14px" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
