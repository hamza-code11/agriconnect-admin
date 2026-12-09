// src/components/admin/machinery/MachineryTabs.tsx
"use client";

import styles from "./MachineryTabs.module.css";

export type TabKey = "bookings" | "owner" | "maintenance";

type Props = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  counts: { bookings: number; owner: number; maintenance: number };
};

export default function MachineryTabs({ activeTab, onTabChange, counts }: Props) {
  const TABS: { key: TabKey; label: string }[] = [
    { key: "bookings", label: "Bookings History" },
    { key: "owner", label: "Owner Info" },
    { key: "maintenance", label: "Maintenance" },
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

