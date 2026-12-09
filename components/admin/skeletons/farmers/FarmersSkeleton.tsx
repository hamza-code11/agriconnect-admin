// src/components/admin/skeletons/farmers/FarmersSkeleton.tsx
import FarmersHeaderSkeleton from "./FarmersHeaderSkeleton";
import FarmersFiltersSkeleton from "./FarmersFiltersSkeleton";
import FarmersTableSkeleton from "./FarmersTableSkeleton";
import styles from "./skeleton.module.css";

export default function FarmersSkeleton() {
  return (
    <div className={styles.container}>
      <FarmersHeaderSkeleton />
      <FarmersFiltersSkeleton />
      <FarmersTableSkeleton />
      
      {/* Pagination Skeleton */}
      <div className={styles.paginationRow}>
        <div className={styles.skeletonBase} style={{ width: "180px", height: "14px" }} />
        <div style={{ display: "flex", gap: "8px" }}>
          <div className={styles.skeletonBase} style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)" }} />
          <div className={styles.skeletonBase} style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)" }} />
          <div className={styles.skeletonBase} style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)" }} />
          <div className={styles.skeletonBase} style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)" }} />
        </div>
      </div>
    </div>
  );
}
