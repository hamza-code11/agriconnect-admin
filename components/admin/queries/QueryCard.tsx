// src/components/admin/queries/QueryCard.tsx
"use client";

import styles from "./QueryCard.module.css";

const Icons = {
  Image: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>
    </svg>
  ),
  Audio: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
  ),
  Calendar: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
};

export type QueryStatus = "Pending" | "Resolved";
export type UserRole = "Farmer" | "Buyer" | "Labour" | "Machinery";

export type Query = {
  id: string;
  user: { name: string; role: UserRole; avatar: string; phone: string };
  subject: string;
  description: string;
  images: string[];
  audioUrls: string[];
  date: string;
  status: QueryStatus;
};

type Props = {
  query: Query;
  onResolve: (id: string) => void;
  onView: (query: Query) => void;
};

export default function QueryCard({ query, onResolve, onView }: Props) {
  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.cardHeader}>
        <div className={styles.userInfo}>
          <img src={query.user.avatar} alt={query.user.name} className={styles.avatar} />
          <div className={styles.userText}>
            <span className={styles.userName}>{query.user.name}</span>
            <span className={styles.userRole}>{query.user.role}</span>
          </div>
        </div>
        <span className={`${styles.statusBadge} ${query.status === "Pending" ? styles.statusPending : styles.statusResolved}`}>
          {query.status}
        </span>
      </div>

      {/* Subject + Description */}
      <p className={styles.subject}>{query.subject}</p>
      <p className={styles.description}>{query.description}</p>

      {/* Attachments */}
      {(query.images.length > 0 || query.audioUrls.length > 0) && (
        <div className={styles.attachments}>
          {/* Images */}
          {query.images.length > 0 && (
            <div>
              <span className={styles.attachmentLabel}>
                <Icons.Image /> {query.images.length} Image(s)
              </span>
              <div className={styles.imagesGrid}>
                {query.images.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    alt="attachment" 
                    className={styles.imageThumb}
                    onClick={() => window.open(img, "_blank")}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Audio Messages (Multiple) */}
          {query.audioUrls.length > 0 && (
            <div>
              <span className={styles.attachmentLabel}>
                <Icons.Audio /> {query.audioUrls.length} Audio Message(s)
              </span>
              {query.audioUrls.map((audio, idx) => (
                <div key={idx} className={styles.audioItem}>
                  <audio controls src={audio} className={styles.audioPlayer} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className={styles.cardFooter}>
        <span className={styles.date}><Icons.Calendar /> {query.date}</span>
        <div className={styles.footerActions}>
          <button className={styles.viewBtn} onClick={() => onView(query)}>
            View Detail
          </button>
          {query.status === "Pending" && (
            <button className={styles.resolveBtn} onClick={() => onResolve(query.id)}>
              Resolve
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

