// src/components/admin/skeletons/labours/LabourProfileCardSkeleton.tsx
import styles from "./skeleton.module.css";

export default function LabourProfileCardSkeleton() {
  return (
    <div className={styles.profileCard}>
      <div className={`${styles.avatarLarge} ${styles.skeletonBase}`} />

      <div className={styles.profileInfo}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <div className={styles.skeletonBase} style={{ width: "180px", height: "24px" }} />
          <div className={styles.skeletonBase} style={{ width: "70px", height: "20px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "60px", height: "20px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "80px", height: "20px", borderRadius: "var(--radius-full)" }} />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "12px" }}>
          <div className={styles.skeletonBase} style={{ width: "170px", height: "14px" }} />
          <div className={styles.skeletonBase} style={{ width: "130px", height: "14px" }} />
          <div className={styles.skeletonBase} style={{ width: "150px", height: "14px" }} />
          <div className={styles.skeletonBase} style={{ width: "150px", height: "14px" }} />
          <div className={styles.skeletonBase} style={{ width: "140px", height: "14px" }} />
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
          <div className={styles.skeletonBase} style={{ width: "100px", height: "36px", borderRadius: "var(--radius-full)" }} />
          <div className={styles.skeletonBase} style={{ width: "120px", height: "36px", borderRadius: "var(--radius-full)" }} />
        </div>
      </div>

      <div className={styles.statsRow}>
        {[1, 2, 3].map((i) => (
          <div key={i} className={styles.statBox}>
            <div className={styles.skeletonBase} style={{ width: "50px", height: "20px", margin: "0 auto" }} />
            <div className={styles.skeletonBase} style={{ width: "55px", height: "10px", margin: "6px auto 0" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

