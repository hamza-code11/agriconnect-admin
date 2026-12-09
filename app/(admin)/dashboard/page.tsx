// src/app/(admin)/dashboard/page.tsx
import StatsGrid from "@/components/admin/dashboard/StatsGrid";
import DashboardCharts from "@/components/admin/dashboard/DashboardCharts";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  return (
    <div className={styles.container}>
      {/* Welcome Section */}
      <div className={styles.welcomeSection}>
        <div>
          <h2 className={styles.welcomeTitle}>Welcome back, Ali! 👋</h2>
          <p className={styles.welcomeSubtitle}>Here is what's happening on your platform today.</p>
        </div>
      </div>

      {/* Stats Cards Component */}
      <StatsGrid />

      {/* Charts Component */}
      <DashboardCharts />
    </div>
  );
}