// src/components/admin/skeletons/queries/QueriesHeaderSkeleton.tsx
import styles from "./skeleton.module.css";

export default function QueriesHeaderSkeleton() {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerTitleGroup}>
        <div className={styles.skeletonBase} style={{ width: "180px", height: "28px" }} />
        <div className={styles.skeletonBase} style={{ width: "300px", height: "14px" }} />
      </div>
    </div>
  );
}

