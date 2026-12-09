// src/components/admin/labours/LabourTabs.tsx
"use client";

import styles from "./LabourTabs.module.css";

export type TabKey = "jobs" | "payments" | "skills";

type Props = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  counts: { jobs: number; payments: number; skills: number };
};

export default function LabourTabs({ activeTab, onTabChange, counts }: Props) {
  const TABS: { key: TabKey; label: string }[] = [
    { key: "jobs", label: "Job History" },
    { key: "payments", label: "Payments" },
    { key: "skills", label: "Skills & Info" },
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
