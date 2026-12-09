// src/components/admin/skeletons/labours/LabourDetailSkeleton.tsx
import LabourProfileCardSkeleton from "./LabourProfileCardSkeleton";
import LabourTabsSkeleton from "./LabourTabsSkeleton";
import LabourJobsTabSkeleton from "./LabourJobsTabSkeleton";
import styles from "./skeleton.module.css";

export default function LabourDetailSkeleton() {
  return (
    <div className={styles.container}>
      {/* Back Button */}
      <div className={styles.skeletonBase} style={{ width: "140px", height: "16px" }} />

      {/* Profile Card */}
      <LabourProfileCardSkeleton />

      {/* Tabs */}
      <LabourTabsSkeleton />

      {/* Tab Content (Jobs by default) */}
      <div style={{ minHeight: "300px" }}>
        <LabourJobsTabSkeleton />
      </div>
    </div>
  );
}

