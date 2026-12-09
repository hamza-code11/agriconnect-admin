// src/components/admin/buyers/BuyerTabs.tsx
"use client";

import styles from "./BuyerTabs.module.css";

export type TabKey = "offers" | "purchases";

type Props = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  counts: { offers: number; purchases: number };
};

export default function BuyerTabs({ activeTab, onTabChange, counts }: Props) {
  const TABS: { key: TabKey; label: string }[] = [
    { key: "offers", label: "Offers Made" },
    { key: "purchases", label: "Purchased Crops" },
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
