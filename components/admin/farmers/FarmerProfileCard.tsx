// src/components/admin/farmers/FarmerProfileCard.tsx
"use client";

import styles from "./FarmerProfileCard.module.css";

const Icons = {
  Phone: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  ),
  Mail: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  ),
  MapPin: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>
    </svg>
  ),
  Calendar: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  Check: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  Message: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
};

type Props = {
  farmer: {
    name: string;
    email: string;
    phone: string;
    location: string;
    joinedDate: string;
    avatar: string;
    isVerified: boolean;
    isActive: boolean;
    totalCrops: number;
    totalListings: number;
    totalLabourRequests: number;
  };
};

export default function FarmerProfileCard({ farmer }: Props) {
  return (
    <div className={styles.card}>
      <img src={farmer.avatar} alt={farmer.name} className={styles.avatar} />
      
      <div className={styles.infoArea}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{farmer.name}</span>
          {farmer.isVerified && (
            <span className={styles.verifiedBadge}><Icons.Check /> Verified</span>
          )}
          <span className={`${styles.statusBadge} ${farmer.isActive ? styles.statusActive : styles.statusSuspended}`}>
            {farmer.isActive ? "Active" : "Suspended"}
          </span>
        </div>
        
        <div className={styles.metaRow}>
          <span className={styles.metaItem}><Icons.Mail /> {farmer.email}</span>
          <span className={styles.metaItem}><Icons.Phone /> {farmer.phone}</span>
          <span className={styles.metaItem}><Icons.MapPin /> {farmer.location}</span>
          <span className={styles.metaItem}><Icons.Calendar /> Joined {farmer.joinedDate}</span>
        </div>

        <div className={styles.contactRow}>
          <a href={`tel:${farmer.phone}`} className={styles.contactBtn}>
            <Icons.Phone /> Call
          </a>
          <a href={`sms:${farmer.phone}`} className={`${styles.contactBtn} ${styles.contactBtnSecondary}`}>
            <Icons.Message /> Message
          </a>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{farmer.totalCrops}</div>
          <div className={styles.statLabel}>Crops</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{farmer.totalListings}</div>
          <div className={styles.statLabel}>Listings</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{farmer.totalLabourRequests}</div>
          <div className={styles.statLabel}>Labour</div>
        </div>
      </div>
    </div>
  );
}