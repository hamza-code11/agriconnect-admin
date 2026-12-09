// src/components/admin/farmers/FarmerTabs.tsx
"use client";

import styles from "./FarmerTabs.module.css";

export type TabKey = "crops" | "listings" | "labour" | "machinery";

type Props = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  counts: { crops: number; listings: number; labour: number; machinery: number };
};

export default function FarmerTabs({ activeTab, onTabChange, counts }: Props) {
  const TABS: { key: TabKey; label: string }[] = [
    { key: "crops", label: "Crops & Tasks" },
    { key: "listings", label: "Sell Listings" },
    { key: "labour", label: "Labour Requests" },
    { key: "machinery", label: "Machinery" },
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