// src/components/admin/skeletons/buyers/BuyersSkeleton.tsx
import BuyersHeaderSkeleton from "./BuyersHeaderSkeleton";
import BuyersFiltersSkeleton from "./BuyersFiltersSkeleton";
import BuyersTableSkeleton from "./BuyersTableSkeleton";
import styles from "./skeleton.module.css";

export default function BuyersSkeleton() {
  return (
    <div className={styles.container}>
      <BuyersHeaderSkeleton />
      <BuyersFiltersSkeleton />
      <BuyersTableSkeleton />
      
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
