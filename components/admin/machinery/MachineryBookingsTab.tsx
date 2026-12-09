// src/components/admin/machinery/MachineryBookingsTab.tsx
"use client";

import styles from "./MachineryBookingsTab.module.css";

const BOOKINGS = [
  {
    id: "b1",
    farmer: { name: "Ahmed Raza", avatar: "https://i.pravatar.cc/150?img=11", phone: "03001234567" },
    startDate: "10 Nov 2024",
    endDate: "15 Nov 2024",
    days: 5,
    totalPrice: "40,000",
    status: "Completed",
  },
  {
    id: "b2",
    farmer: { name: "Zain Ali", avatar: "https://i.pravatar.cc/150?img=15", phone: "03039988776" },
    startDate: "20 Nov 2024",
    endDate: "22 Nov 2024",
    days: 2,
    totalPrice: "16,000",
    status: "Ongoing",
  },
];

export default function MachineryBookingsTab() {
  return (
    <div className={styles.wrapper}>
      {BOOKINGS.map((b) => (
        <div key={b.id} className={styles.card}>
          <div className={styles.header}>
            <img src={b.farmer.avatar} alt={b.farmer.name} className={styles.avatar} />
            <div className={styles.info}>
              <div className={styles.name}>Rented by: {b.farmer.name}</div>
              <div className={styles.phone}>📞 {b.farmer.phone}</div>
            </div>
            <span className={`${styles.status} ${b.status === "Completed" ? styles.statusCompleted : styles.statusOngoing}`}>
              {b.status}
            </span>
          </div>
          <div className={styles.body}>
            <div className={styles.dateBox}>
              <div className={styles.label}>Duration</div>
              <div className={styles.value}>{b.startDate} → {b.endDate}</div>
              <div className={styles.subValue}>({b.days} days)</div>
            </div>
            <div className={styles.priceBox}>
              <div className={styles.label}>Total Price</div>
              <div className={styles.priceValue}>PKR {b.totalPrice}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
