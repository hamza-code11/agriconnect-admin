// src/components/admin/machinery/MachineryMaintenanceTab.tsx
"use client";

import styles from "./MachineryMaintenanceTab.module.css";

export default function MachineryMaintenanceTab() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.infoCard}>
        <h3 className={styles.title}>Machine Details</h3>
        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.label}>Model Year</span>
            <span className={styles.value}>2022</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Registration No.</span>
            <span className={styles.value}>LES-1234</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Engine Hours</span>
            <span className={styles.value}>1,450 hrs</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Last Serviced</span>
            <span className={styles.value}>15 Oct 2024</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Next Service Due</span>
            <span className={styles.value}>15 Jan 2025</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Condition</span>
            <span className={`${styles.value} ${styles.conditionGood}`}>Good</span>
          </div>
        </div>
      </div>
    </div>
  );
}
