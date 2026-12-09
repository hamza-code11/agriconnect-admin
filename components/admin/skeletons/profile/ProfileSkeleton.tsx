// src/components/admin/skeletons/profile/ProfileSkeleton.tsx
import styles from "./skeleton.module.css";

export default function ProfileSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.skeletonBase} style={{ width: "180px", height: "28px" }} />
      <div className={styles.skeletonBase} style={{ width: "280px", height: "14px", marginBottom: "16px" }} />

      {/* Info Card */}
      <div className={styles.card}>
        <div className={styles.skeletonBase} style={{ width: "150px", height: "20px" }} />
        <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className={styles.skeletonBase} style={{ width: "60px", height: "12px" }} />
            <div className={styles.skeletonBase} style={{ width: "100%", height: "40px" }} />
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className={styles.skeletonBase} style={{ width: "60px", height: "12px" }} />
            <div className={styles.skeletonBase} style={{ width: "100%", height: "40px" }} />
          </div>
        </div>
        <div className={styles.skeletonBase} style={{ width: "120px", height: "40px", alignSelf: "flex-end", marginTop: "10px" }} />
      </div>

      {/* Password Card */}
      <div className={styles.card}>
        <div className={styles.skeletonBase} style={{ width: "180px", height: "20px" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "10px" }}>
          <div className={styles.skeletonBase} style={{ width: "100%", height: "40px" }} />
          <div style={{ display: "flex", gap: "20px" }}>
            <div className={styles.skeletonBase} style={{ flex: 1, height: "40px" }} />
            <div className={styles.skeletonBase} style={{ flex: 1, height: "40px" }} />
          </div>
        </div>
        <div className={styles.skeletonBase} style={{ width: "150px", height: "40px", alignSelf: "flex-end", marginTop: "10px" }} />
      </div>
    </div>
  );
}
