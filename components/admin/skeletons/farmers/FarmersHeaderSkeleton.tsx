// src/components/admin/skeletons/farmers/FarmersHeaderSkeleton.tsx
import styles from "./skeleton.module.css";

export default function FarmersHeaderSkeleton() {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerTitleGroup}>
        <div className={styles.skeletonBase} style={{ width: "220px", height: "28px" }} />
        <div className={styles.skeletonBase} style={{ width: "320px", height: "14px" }} />
      </div>
    </div>
  );
}
