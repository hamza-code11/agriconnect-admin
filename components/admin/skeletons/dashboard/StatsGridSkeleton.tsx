// src/components/admin/skeletons/dashboard/StatsGridSkeleton.tsx
import styles from "./skeleton.module.css";

export default function StatsGridSkeleton() {
  return (
    <div className={styles.statsGrid}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className={styles.statCard}>
          <div className={`${styles.iconBox} ${styles.skeletonBase}`} />
          <div className={styles.statInfo}>
            <div className={`${styles.skeletonBase}`} style={{ width: "80px", height: "14px", marginBottom: "8px" }} />
            <div className={`${styles.skeletonBase}`} style={{ width: "50px", height: "20px" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
