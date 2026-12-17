// src/components/admin/machinery/MachineryTabs.tsx
"use client";

import styles from "./MachineryTabs.module.css";

export type MachineryTabKey = "machinery" | "bookings";

type Props = {
  activeTab: MachineryTabKey;
  onTabChange: (tab: MachineryTabKey) => void;
  counts: { machinery: number; bookings: number };
};

export default function MachineryTabs({ activeTab, onTabChange, counts }: Props) {
  const TABS: { key: MachineryTabKey; label: string }[] = [
    { key: "machinery", label: "Machinery Listings" },
    { key: "bookings", label: "Booking History" },
  ];

  return (
    <div className={styles.tabs}>
      {TABS.map((t) => (
        <button
          key={t.key}
          className={`${styles.tab} ${activeTab === t.key ? styles.tabActive : ""}`}
          onClick={() => onTabChange(t.key)}
        >
          {t.label} <span className={styles.count}>{counts[t.key]}</span>
        </button>
      ))}
    </div>
  );
}
