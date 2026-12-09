// src/components/admin/skeletons/queries/QueriesSkeleton.tsx
import QueriesHeaderSkeleton from "./QueriesHeaderSkeleton";
import QueriesFiltersSkeleton from "./QueriesFiltersSkeleton";
import QueryCardsSkeleton from "./QueryCardsSkeleton";
import styles from "./skeleton.module.css";

export default function QueriesSkeleton() {
  return (
    <div className={styles.container}>
      <QueriesHeaderSkeleton />
      <QueriesFiltersSkeleton />
      <QueryCardsSkeleton />
    </div>
  );
}
