// src/components/admin/skeletons/users/UsersSkeleton.tsx
import SkeletonBase from "../shared/SkeletonBase";
import UsersHeaderSkeleton from "./UsersHeaderSkeleton";
import UsersFiltersSkeleton from "./UsersFiltersSkeleton";
import UsersTableSkeleton from "./UsersTableSkeleton";
import styles from "./skeleton.module.css";

export default function UsersSkeleton() {
  return (
    <div className={styles.container}>
      <UsersHeaderSkeleton />
      <UsersFiltersSkeleton />
      <UsersTableSkeleton />
      
      {/* Pagination Skeleton */}
      <div className={styles.paginationRow}>
        <SkeletonBase width="180px" height="14px" />
        <div className={styles.chipGroup}>
          <SkeletonBase width="36px" height="36px" borderRadius="var(--radius-md)" />
          <SkeletonBase width="36px" height="36px" borderRadius="var(--radius-md)" />
          <SkeletonBase width="36px" height="36px" borderRadius="var(--radius-md)" />
          <SkeletonBase width="36px" height="36px" borderRadius="var(--radius-md)" />
        </div>
      </div>
    </div>
  );
}
