// src/components/admin/skeletons/labours/LabourPaymentsTabSkeleton.tsx
import styles from "./skeleton.module.css";

export default function LabourPaymentsTabSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      {/* Summary Strip */}
      <div className={styles.summaryStrip}>
        {[1, 2].map((i) => (
          <div key={i} className={styles.summaryBox}>
            <div className={styles.skeletonBase} style={{ width: "80px", height: "11px", marginBottom: "6px" }} />
            <div className={styles.skeletonBase} style={{ width: "130px", height: "22px" }} />
          </div>
        ))}
      </div>

      {/* Table Rows */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableRow} style={{ backgroundColor: "var(--bg-secondary)", borderBottom: "1px solid var(--border-color)" }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={styles.skeletonBase} style={{ width: "70%", height: "11px" }} />
          ))}
        </div>

        {[1, 2, 3].map((row) => (
          <div key={row} className={styles.tableRow}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div className={styles.skeletonBase} style={{ width: "28px", height: "28px", borderRadius: "var(--radius-full)" }} />
              <div className={styles.skeletonBase} style={{ width: "90px", height: "13px" }} />
            </div>
            <div className={styles.skeletonBase} style={{ width: "130px", height: "12px" }} />
            <div className={styles.skeletonBase} style={{ width: "70px", height: "18px", borderRadius: "var(--radius-sm)" }} />
            <div className={styles.skeletonBase} style={{ width: "80px", height: "12px" }} />
            <div className={styles.skeletonBase} style={{ width: "70px", height: "14px", marginLeft: "auto" }} />
            <div className={styles.skeletonBase} style={{ width: "60px", height: "22px", borderRadius: "var(--radius-full)", marginLeft: "auto" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

