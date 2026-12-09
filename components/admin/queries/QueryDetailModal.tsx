// src/components/admin/queries/QueryDetailModal.tsx
"use client";

import styles from "./QueryDetailModal.module.css";
import type { Query } from "./QueryCard";

const Icons = {
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  ),
  Message: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
  Image: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>
    </svg>
  ),
  Audio: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
  ),
  Close: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
};

type Props = {
  query: Query | null;
  onClose: () => void;
  onResolve: (id: string) => void;
};

export default function QueryDetailModal({ query, onClose, onResolve }: Props) {
  if (!query) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}><Icons.Close /></button>

        <div className={styles.modalBody}>
          {/* User Header */}
          <div className={styles.userHeader}>
            <img src={query.user.avatar} alt={query.user.name} className={styles.avatar} />
            <div className={styles.userInfo}>
              <span className={styles.name}>{query.user.name}</span>
              <span className={styles.role}>{query.user.role}</span>
            </div>
          </div>

          {/* Contact Buttons */}
          <div className={styles.contactRow}>
            <a href={`tel:${query.user.phone}`} className={styles.contactBtn}>
              <Icons.Phone /> Call Now
            </a>
            <a href={`sms:${query.user.phone}`} className={`${styles.contactBtn} ${styles.contactBtnSecondary}`}>
              <Icons.Message /> Message
            </a>
          </div>

          {/* Status */}
          <span className={`${styles.statusBadge} ${query.status === "Pending" ? styles.statusPending : styles.statusResolved}`}>
            {query.status}
          </span>

          {/* Subject & Description */}
          <div>
            <h3 className={styles.subject}>{query.subject}</h3>
            <p className={styles.description}>{query.description}</p>
          </div>

          {/* Images */}
          {query.images.length > 0 && (
            <div>
              <div className={styles.sectionTitle}><Icons.Image /> Images ({query.images.length})</div>
              <div className={styles.imagesGrid}>
                {query.images.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    alt="attachment" 
                    className={styles.fullImage}
                    onClick={() => window.open(img, "_blank")}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Audio Messages */}
          {query.audioUrls.length > 0 && (
            <div>
              <div className={styles.sectionTitle}><Icons.Audio /> Audio Messages ({query.audioUrls.length})</div>
              {query.audioUrls.map((audio, idx) => (
                <div key={idx} className={styles.audioItem}>
                  <audio controls src={audio} className={styles.audioPlayer} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {query.status === "Pending" && (
          <div className={styles.modalFooter}>
            <button className={styles.resolveBtn} onClick={() => { onResolve(query.id); onClose(); }}>
              Mark as Resolved
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

