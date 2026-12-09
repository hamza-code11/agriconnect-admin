// src/components/admin/skeletons/shared/SkeletonBase.tsx
import styles from "../users/skeleton.module.css";

type Props = {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  className?: string;
};

export default function SkeletonBase({ 
  width = "100%", 
  height = "16px", 
  borderRadius = "var(--radius-sm)",
  className = "" 
}: Props) {
  return (
    <div 
      className={`${styles.skeletonBase} ${className}`}
      style={{ width, height, borderRadius }}
    />
  );
}
