// src/components/admin/skeletons/users/UsersHeaderSkeleton.tsx
import SkeletonBase from "../shared/SkeletonBase";
import styles from "./skeleton.module.css";

export default function UsersHeaderSkeleton() {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerTitleGroup}>
        <SkeletonBase width="200px" height="28px" />
        <SkeletonBase width="320px" height="14px" />
      </div>
      <SkeletonBase width="120px" height="40px" borderRadius="var(--radius-full)" />
    </div>
  );
}
