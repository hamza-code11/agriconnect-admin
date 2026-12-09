// src/components/admin/skeletons/machinery/MachineryDetailSkeleton.tsx
import styles from "./skeleton.module.css";

export default function MachineryDetailSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.skeletonBase} style={{ width: "140px", height: "16px" }} />
      
      {/* Profile Card Skeleton */}
      <div className={styles.profileCard}>
        <div className={`${styles.imageLarge} ${styles.skeletonBase}`} />
        <div className={styles.profileInfo}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <div className={styles.skeletonBase} style={{ width: "180px", height: "24px" }} />
            <div className={styles.skeletonBase} style={{ width: "70px", height: "20px", borderRadius: "var(--radius-full)" }} />
            <div className={styles.skeletonBase} style={{ width: "80px", height: "20px", borderRadius: "var(--radius-full)" }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "16px" }}>
            <div className={styles.skeletonBase} style={{ width: "170px", height: "14px" }} />
            <div className={styles.skeletonBase} style={{ width: "150px", height: "14px" }} />
            <div className={styles.skeletonBase} style={{ width: "140px", height: "14px" }} />
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <div className={styles.skeletonBase} style={{ width: "100px", height: "32px", borderRadius: "var(--radius-md)" }} />
            <div className={styles.skeletonBase} style={{ width: "120px", height: "32px", borderRadius: "var(--radius-md)" }} />
          </div>
        </div>
        <div className={styles.statsRow}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.statBox}>
              <div className={styles.skeletonBase} style={{ width: "60px", height: "20px", margin: "0 auto" }} />
              <div className={styles.skeletonBase} style={{ width: "55px", height: "10px", margin: "6px auto 0" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsRow}>
        {[1, 2, 3].map((i) => (
          <div key={i} className={`${styles.tabWide} ${styles.skeletonBase}`} />
        ))}
      </div>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
        {[1, 2].map((i) => (
          <div key={i} className={styles.skeletonBase} style={{ width: "100%", height: "120px", borderRadius: "var(--radius-lg)" }} />
        ))}
      </div>
    </div>
  );
}

