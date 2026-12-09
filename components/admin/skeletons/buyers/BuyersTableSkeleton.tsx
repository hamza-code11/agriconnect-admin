// src/components/admin/skeletons/buyers/BuyersTableSkeleton.tsx
import styles from "./skeleton.module.css";

export default function BuyersTableSkeleton() {
  return (
    <div className={styles.tableWrapper}>
      {/* Table Header */}
      <div className={styles.tableHeader}>
        <div className={styles.skeletonBase} style={{ width: "60px", height: "12px" }} />
        <div className={styles.skeletonBase} style={{ width: "70px", height: "12px" }} />
        <div className={styles.skeletonBase} style={{ width: "50px", height: "12px" }} />
        <div className={styles.skeletonBase} style={{ width: "60px", height: "12px" }} />
        <div className={styles.skeletonBase} style={{ width: "60px", height: "12px", marginLeft: "auto" }} />
      </div>

      {/* 5 Rows */}
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={styles.tableRow}>
          {/* User (Avatar + Name) */}
          <div className={styles.userCell}>
            <div className={`${styles.avatar} ${styles.skeletonBase}`} />
            <div className={styles.userInfo}>
              <div className={styles.skeletonBase} style={{ width: "80%", height: "14px" }} />
              <div className={styles.skeletonBase} style={{ width: "60%", height: "12px" }} />
            </div>
          </div>
          
          {/* Location */}
          <div className={styles.skeletonBase} style={{ width: "80px", height: "14px" }} />
          
          {/* Offers / Purchases Badge */}
          <div className={styles.skeletonBase} style={{ width: "70px", height: "22px", borderRadius: "var(--radius-full)" }} />
          
          {/* Joined Date */}
          <div className={styles.skeletonBase} style={{ width: "80px", height: "14px" }} />
          
          {/* Actions */}
          <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
            <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-md)" }} />
            <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-md)" }} />
            <div className={styles.skeletonBase} style={{ width: "32px", height: "32px", borderRadius: "var(--radius-md)" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
