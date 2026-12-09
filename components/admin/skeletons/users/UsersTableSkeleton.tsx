// src/components/admin/skeletons/users/UsersTableSkeleton.tsx
import SkeletonBase from "../shared/SkeletonBase";
import styles from "./skeleton.module.css";

export default function UsersTableSkeleton() {
  return (
    <div className={styles.tableWrapper}>
      {/* Table Header */}
      <div className={styles.tableHeader}>
        <SkeletonBase width="60px" height="12px" />
        <SkeletonBase width="50px" height="12px" />
        <SkeletonBase width="60px" height="12px" />
        <SkeletonBase width="60px" height="12px" />
        <SkeletonBase width="60px" height="12px" />
      </div>

      {/* 5 Rows */}
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={styles.tableRow}>
          <div className={styles.userCell}>
            <div className={styles.avatar}>
              <SkeletonBase width="100%" height="100%" borderRadius="var(--radius-full)" />
            </div>
            <div className={styles.userInfo}>
              <SkeletonBase width="80%" height="14px" />
              <SkeletonBase width="60%" height="12px" />
            </div>
          </div>
          <SkeletonBase width="70px" height="22px" borderRadius="var(--radius-full)" />
          <SkeletonBase width="90px" height="14px" />
          <SkeletonBase width="80px" height="14px" />
          <SkeletonBase width="60px" height="28px" borderRadius="var(--radius-md)" />
        </div>
      ))}
    </div>
  );
}
