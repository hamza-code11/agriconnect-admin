// src/components/admin/skeletons/users/UsersFiltersSkeleton.tsx
import SkeletonBase from "../shared/SkeletonBase";
import styles from "./skeleton.module.css";

export default function UsersFiltersSkeleton() {
  return (
    <div className={styles.filtersWrapper}>
      {/* Search */}
      <SkeletonBase width="100%" height="44px" borderRadius="var(--radius-full)" />
      
      {/* Tabs + Roles */}
      <div className={styles.filterRow}>
        <div className={styles.chipGroup}>
          <SkeletonBase width="90px" height="34px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="110px" height="34px" borderRadius="var(--radius-full)" />
        </div>
        <div className={styles.chipGroup}>
          <SkeletonBase width="50px" height="28px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="70px" height="28px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="60px" height="28px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="70px" height="28px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="90px" height="28px" borderRadius="var(--radius-full)" />
        </div>
      </div>
    </div>
  );
}
