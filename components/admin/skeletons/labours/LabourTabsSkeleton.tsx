// src/components/admin/skeletons/labours/LabourTabsSkeleton.tsx
import styles from "./skeleton.module.css";

export default function LabourTabsSkeleton() {
  return (
    <div className={styles.tabsRow}>
      <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
      <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
      <div className={`${styles.tabWide} ${styles.skeletonBase}`} />
    </div>
  );
}

