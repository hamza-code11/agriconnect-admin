// src/components/admin/labours/LabourProfileCard.tsx
"use client";

import styles from "./LabourProfileCard.module.css";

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
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  ),
  Id: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2"></rect>
      <circle cx="8" cy="12" r="2"></circle>
      <line x1="14" y1="10" x2="20" y2="10"></line>
      <line x1="14" y1="14" x2="18" y2="14"></line>
    </svg>
  ),
};

type Props = {
  labour: {
    name: string;
    email: string;
    phone: string;
    location: string;
    joinedDate: string;
    avatar: string;
    isVerified: boolean;
    isActive: boolean;
    cnic: string;
    totalJobs: number;
    totalEarnings: string;
    rating: number;
    totalReviews: number;
  };
};

export default function LabourProfileCard({ labour }: Props) {
  return (
    <div className={styles.card}>
      <img src={labour.avatar} alt={labour.name} className={styles.avatar} />

      <div className={styles.infoArea}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{labour.name}</span>
          {labour.isVerified && (
            <span className={styles.verifiedBadge}><Icons.Check /> Verified</span>
          )}
          <span className={`${styles.statusBadge} ${labour.isActive ? styles.statusActive : styles.statusSuspended}`}>
            {labour.isActive ? "Active" : "Suspended"}
          </span>
          <span className={styles.ratingBadge}>
            <Icons.Star /> {labour.rating} ({labour.totalReviews})
          </span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}><Icons.Mail /> {labour.email}</span>
          <span className={styles.metaItem}><Icons.Phone /> {labour.phone}</span>
          <span className={styles.metaItem}><Icons.MapPin /> {labour.location}</span>
          <span className={styles.metaItem}><Icons.Id /> CNIC: {labour.cnic}</span>
          <span className={styles.metaItem}><Icons.Calendar /> Joined {labour.joinedDate}</span>
        </div>

        <div className={styles.contactRow}>
          <a href={`tel:${labour.phone}`} className={styles.contactBtn}>
            <Icons.Phone /> Call
          </a>
          <a href={`sms:${labour.phone}`} className={`${styles.contactBtn} ${styles.contactBtnSecondary}`}>
            <Icons.Message /> Message
          </a>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{labour.totalJobs}</div>
          <div className={styles.statLabel}>Jobs</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>PKR {labour.totalEarnings}</div>
          <div className={styles.statLabel}>Earned</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{labour.rating}★</div>
          <div className={styles.statLabel}>Rating</div>
        </div>
      </div>
    </div>
  );
}
