// src/components/admin/skeletons/labours/LabourJobsTabSkeleton.tsx
import styles from "./skeleton.module.css";

export default function LabourJobsTabSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      {[1, 2, 3].map((i) => (
        <div key={i} className={styles.detailCard}>
          {/* Header: farmer + status */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingBottom: "10px", borderBottom: "1px dashed var(--border-color)" }}>
            <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-full)" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
              <div className={styles.skeletonBase} style={{ width: "180px", height: "14px" }} />
              <div className={styles.skeletonBase} style={{ width: "110px", height: "11px" }} />
            </div>
            <div className={styles.skeletonBase} style={{ width: "80px", height: "22px", borderRadius: "var(--radius-full)" }} />
          </div>

          {/* Body: crop + wage */}
          <div style={{ display: "flex", gap: "var(--spacing-md)", alignItems: "center" }}>
            <div className={styles.skeletonBase} style={{ width: "56px", height: "56px", borderRadius: "var(--radius-md)", flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
              <div className={styles.skeletonBase} style={{ width: "140px", height: "16px" }} />
              <div className={styles.skeletonBase} style={{ width: "120px", height: "12px" }} />
              <div className={styles.skeletonBase} style={{ width: "170px", height: "11px" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-end" }}>
              <div className={styles.skeletonBase} style={{ width: "90px", height: "20px" }} />
              <div className={styles.skeletonBase} style={{ width: "110px", height: "11px" }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

