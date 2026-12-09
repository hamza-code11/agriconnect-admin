// src/components/admin/machinery/MachineryProfileCard.tsx
"use client";

import styles from "./MachineryProfileCard.module.css";

const Icons = {
  MapPin: () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>),
  Calendar: () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>),
  Id: () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><circle cx="8" cy="12" r="2"></circle><line x1="14" y1="10" x2="20" y2="10"></line><line x1="14" y1="14" x2="18" y2="14"></line></svg>),
  Star: () => (<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>),
};

type Props = { machine: any };

export default function MachineryProfileCard({ machine }: Props) {
  return (
    <div className={styles.card}>
      <img src={machine.image} alt={machine.name} className={styles.machineImage} />

      <div className={styles.infoArea}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{machine.name}</span>
          <span className={styles.typeBadge}>{machine.type}</span>
          <span className={`${styles.statusBadge} ${machine.status === "Available" ? styles.statusAvailable : machine.status === "Rented" ? styles.statusRented : styles.statusMaintenance}`}>
            {machine.status}
          </span>
          <span className={styles.ratingBadge}><Icons.Star /> {machine.rating} ({machine.totalReviews})</span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}><Icons.Id /> Reg No: {machine.registrationNo}</span>
          <span className={styles.metaItem}><Icons.Calendar /> Model Year: {machine.modelYear}</span>
          <span className={styles.metaItem}><Icons.MapPin /> {machine.location}</span>
        </div>

        <div className={styles.ownerRow}>
          <span className={styles.ownerLabel}>Owned by:</span>
          <span className={styles.ownerName}>{machine.ownerName}</span>
          <a href={`tel:${machine.ownerPhone}`} className={styles.callBtn}>Call Owner</a>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{machine.totalBookings}</div>
          <div className={styles.statLabel}>Bookings</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>PKR {machine.totalEarnings}</div>
          <div className={styles.statLabel}>Earned</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>PKR {machine.pricePerDay}</div>
          <div className={styles.statLabel}>Per Day</div>
        </div>
      </div>
    </div>
  );
}

