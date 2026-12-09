// src/components/admin/skeletons/crops/CropsSkeleton.tsx
import styles from "./skeleton.module.css";

export default function CropsSkeleton() {
  return (
    <div className={styles.container}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div className={styles.skeletonBase} style={{ width: "180px", height: "28px" }} />
          <div className={styles.skeletonBase} style={{ width: "280px", height: "14px" }} />
        </div>
        <div className={styles.skeletonBase} style={{ width: "130px", height: "40px", borderRadius: "var(--radius-md)" }} />
      </div>

      <div className={styles.skeletonBase} style={{ width: "100%", height: "48px", borderRadius: "var(--radius-full)" }} />

      <div className={styles.tableWrapper}>
        <div className={styles.tableRow} style={{ backgroundColor: "var(--bg-secondary)" }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={styles.skeletonBase} style={{ width: "60%", height: "12px" }} />
          ))}
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={styles.tableRow}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div className={styles.skeletonBase} style={{ width: "40px", height: "40px", borderRadius: "var(--radius-md)" }} />
              <div className={styles.skeletonBase} style={{ width: "100px", height: "16px" }} />
            </div>
            <div className={styles.skeletonBase} style={{ width: "80px", height: "14px" }} />
            <div className={styles.skeletonBase} style={{ width: "60px", height: "22px", borderRadius: "var(--radius-full)" }} />
            <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
              <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-md)" }} />
              <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-md)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
