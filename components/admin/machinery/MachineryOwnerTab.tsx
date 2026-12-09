// src/components/admin/machinery/MachineryOwnerTab.tsx
"use client";

import styles from "./MachineryOwnerTab.module.css";

const PhoneIcon = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>);

export default function MachineryOwnerTab({ machine }: { machine: any }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.profile}>
          <img src="https://i.pravatar.cc/150?img=11" alt="Owner" className={styles.avatar} />
          <div className={styles.info}>
            <div className={styles.name}>{machine.ownerName}</div>
            <div className={styles.role}>Machine Owner</div>
          </div>
          <a href={`tel:${machine.ownerPhone}`} className={styles.callBtn}>
            <PhoneIcon /> Call Owner
          </a>
        </div>
        
        <div className={styles.detailsGrid}>
          <div className={styles.detailBox}>
            <span className={styles.label}>Phone</span>
            <span className={styles.value}>{machine.ownerPhone}</span>
          </div>
          <div className={styles.detailBox}>
            <span className={styles.label}>Location</span>
            <span className={styles.value}>{machine.location}</span>
          </div>
          <div className={styles.detailBox}>
            <span className={styles.label}>Total Machines</span>
            <span className={styles.value}>3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
