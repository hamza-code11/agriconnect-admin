// src/components/ui/Toast.tsx
"use client";

import styles from "./Toast.module.css";

export type ToastType = "success" | "error" | "info";

export type ToastItem = {
  id: string;
  type: ToastType;
  message: string;
  isClosing?: boolean;
  duration?: number; // Progress bar animation ke liye duration pass karenge
};

const Icons = {
  Success: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  Error: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  ),
  Info: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  ),
  Close: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
};

type Props = {
  toasts: ToastItem[];
  onRemove: (id: string) => void;
};

export default function Toast({ toasts, onRemove }: Props) {
  if (toasts.length === 0) return null;

  return (
    <div className={styles.toastContainer}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles.toast} ${styles[toast.type]} ${toast.isClosing ? styles.closing : ""}`}
        >
          <div className={styles.contentWrapper}>
            <div className={styles.iconWrapper}>
              {toast.type === "success" && <Icons.Success />}
              {toast.type === "error" && <Icons.Error />}
              {toast.type === "info" && <Icons.Info />}
            </div>
            <span className={styles.message}>{toast.message}</span>
            <button className={styles.closeBtn} onClick={() => onRemove(toast.id)}>
              <Icons.Close />
            </button>
          </div>

          {/* Progress Bar (Line khatam hone ke liye) */}
          <div className={styles.progressBarWrapper}>
            <div 
              className={styles.progressBar} 
              style={{ animationDuration: `${toast.duration || 4000}ms` }} 
            />
          </div>
        </div>
      ))}
    </div>
  );
}
