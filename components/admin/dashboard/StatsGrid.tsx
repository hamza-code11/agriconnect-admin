// src/components/admin/dashboard/StatsGrid.tsx
"use client";

import { useDashboardStats } from "@/hooks/useDashboardStats";
import StatsGridSkeleton from "@/components/admin/skeletons/dashboard/StatsGridSkeleton";
import styles from "./StatsGrid.module.css";

const Icons = {
  Farmers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  Buyers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  ),
  Labours: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  ),
  Machinery: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="18" r="4"></circle><circle cx="19" cy="18" r="2"></circle><path d="M9 18h8"></path><path d="M7 14V6l6-3 3 9"></path><path d="M16 9h4"></path>
    </svg>
  ),
};

export default function StatsGrid() {
  const { stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return <StatsGridSkeleton />;
  }

  const statsData = [
    { title: "Total Farmers", value: stats.farmers.toLocaleString(), icon: Icons.Farmers },
    { title: "Total Buyers", value: stats.buyers.toLocaleString(), icon: Icons.Buyers },
    { title: "Total Labours", value: stats.labours.toLocaleString(), icon: Icons.Labours },
    { title: "Machinery Listed", value: stats.machinery.toLocaleString(), icon: Icons.Machinery },
  ];

  return (
    <div className={styles.statsGrid}>
      {statsData.map((stat, idx) => {
        const StatIcon = stat.icon;
        return (
          <div key={idx} className={styles.statCard}>
            <div className={styles.iconBox}>
              <StatIcon />
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statTitle}>{stat.title}</p>
              <p className={styles.statValue}>{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}