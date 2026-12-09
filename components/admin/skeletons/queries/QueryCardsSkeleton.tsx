// src/components/admin/skeletons/queries/QueryCardsSkeleton.tsx
import styles from "./skeleton.module.css";

export default function QueryCardsSkeleton() {
  return (
    <div className={styles.grid}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className={styles.card}>
          {/* Header */}
          <div className={styles.cardHeader}>
            <div className={styles.userInfo}>
              <div className={styles.avatar + " " + styles.skeletonBase} />
              <div className={styles.userText}>
                <div className={styles.skeletonBase} style={{ width: "70%", height: "14px" }} />
                <div className={styles.skeletonBase} style={{ width: "40%", height: "10px" }} />
              </div>
            </div>
            <div className={styles.badge + " " + styles.skeletonBase} />
          </div>

          {/* Subject */}
          <div className={styles.skeletonBase} style={{ width: "80%", height: "16px", marginTop: "8px" }} />
          
          {/* Description */}
          <div className={styles.skeletonBase} style={{ width: "100%", height: "12px" }} />
          <div className={styles.skeletonBase} style={{ width: "90%", height: "12px" }} />

          {/* Attachments */}
          <div className={styles.attachmentsRow}>
            <div className={styles.imageThumb + " " + styles.skeletonBase} />
            <div className={styles.imageThumb + " " + styles.skeletonBase} />
          </div>
          <div className={styles.audioBar + " " + styles.skeletonBase} />

          {/* Footer */}
          <div className={styles.cardFooter}>
            <div className={styles.skeletonBase} style={{ width: "80px", height: "12px" }} />
            <div className={styles.footerBtns}>
              <div className={styles.btn + " " + styles.skeletonBase} />
              <div className={styles.btn + " " + styles.skeletonBase} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
