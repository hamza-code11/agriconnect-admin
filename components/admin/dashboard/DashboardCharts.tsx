// src/components/admin/dashboard/DashboardCharts.tsx
"use client";

import { useState } from "react";
import { useRoleActivity } from "@/hooks/useRoleActivity";
import styles from "./DashboardCharts.module.css";

const ROLE_COLORS: Record<string, string> = {
  farmer: "#27851F",
  buyer: "#D99428",
  labour: "#2563EB",
  machinery_provider: "#DC4545",
};

const ROLE_LABELS: Record<string, string> = {
  farmer: "Farmer",
  buyer: "Buyer",
  labour: "Labour",
  machinery_provider: "Machinery",
};

export default function DashboardCharts() {
  const [filter, setFilter] = useState("weekly");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { activity, period, isLoading, error } = useRoleActivity(
    filter,
    startDate,
    endDate
  );

  // Build chart data from activity
  const data = activity
    ? [
        {
          key: "farmer",
          label: "Farmer",
          value: activity.farmer.total,
          breakdown: activity.farmer.breakdown,
        },
        {
          key: "buyer",
          label: "Buyer",
          value: activity.buyer.total,
          breakdown: activity.buyer.breakdown,
        },
        {
          key: "labour",
          label: "Labour",
          value: activity.labour.total,
          breakdown: activity.labour.breakdown,
        },
        {
          key: "machinery_provider",
          label: "Machinery",
          value: activity.machinery_provider.total,
          breakdown: activity.machinery_provider.breakdown,
        },
      ]
    : [];

  const maxValue = Math.max(...data.map((d) => d.value), 1);

  // Top contributor
  const topRole = data.reduce(
    (max, d) => (d.value > max.value ? d : max),
    data[0] || { value: 0, label: "-" }
  );

  return (
    <div className={styles.wrapper}>
      {/* Header & Filters */}
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Role-based Activity</h3>
          {period && (
            <p className={styles.subtitle}>
              {period.start_date} to {period.end_date}
            </p>
          )}
        </div>

        <div className={styles.filterArea}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={styles.select}
          >
            <option value="today">Today</option>
            <option value="weekly">This Week</option>
            <option value="monthly">This Month</option>
            <option value="yearly">This Year</option>
            <option value="custom">Custom Date</option>
          </select>

          {filter === "custom" && (
            <div className={styles.customDates}>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={styles.dateInput}
              />
              <span className={styles.toText}>to</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={styles.dateInput}
              />
            </div>
          )}
        </div>
      </div>

      {/* Loading / Error */}
      {isLoading && (
        <div className={styles.stateMsg}>Loading activity...</div>
      )}
      {error && (
        <div className={styles.stateMsgError}>Failed to load activity.</div>
      )}

      {/* Chart */}
      {!isLoading && !error && activity && (
        <>
          {/* Top stats */}
          <div className={styles.topStats}>
            <div className={styles.topStat}>
              <span className={styles.topStatValue}>
                {topRole.label}
              </span>
              <span className={styles.topStatLabel}>Most Active</span>
            </div>
            <div className={styles.topStatDivider} />
            <div className={styles.topStat}>
              <span className={styles.topStatValue}>
                {data.reduce((s, d) => s + d.value, 0)}
              </span>
              <span className={styles.topStatLabel}>Total Actions</span>
            </div>
          </div>

          {/* Bar Chart */}
          <div className={styles.chartContainer}>
            <div className={styles.chartGridLines}>
              {[100, 75, 50, 25, 0].map((percent, idx) => (
                <div key={idx} className={styles.gridLine}>
                  <span className={styles.yAxisLabel}>
                    {Math.round((maxValue * percent) / 100)}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.barsArea}>
              {data.map((item) => {
                const heightPercent = (item.value / maxValue) * 100;
                return (
                  <div key={item.key} className={styles.barWrapper}>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{
                          height: `${heightPercent}%`,
                          backgroundColor: ROLE_COLORS[item.key],
                        }}
                      >
                        <span className={styles.tooltip}>{item.value}</span>
                      </div>
                    </div>
                    <span className={styles.xAxisLabel}>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Breakdown */}
          <div className={styles.breakdownGrid}>
            {data.map((item) => (
              <div key={item.key} className={styles.breakdownCard}>
                <div className={styles.breakdownHeader}>
                  <span
                    className={styles.breakdownDot}
                    style={{ backgroundColor: ROLE_COLORS[item.key] }}
                  />
                  <span className={styles.breakdownTitle}>
                    {ROLE_LABELS[item.key]}
                  </span>
                  <span className={styles.breakdownTotal}>{item.value}</span>
                </div>
                <div className={styles.breakdownList}>
                  {Object.entries(item.breakdown)
                    .filter(([, v]) => (v as number) > 0)
                    .map(([k, v]) => (
                      <div key={k} className={styles.breakdownRow}>
                        <span className={styles.breakdownKey}>
                          {formatLabel(k)}
                        </span>
                        <span className={styles.breakdownVal}>{v}</span>
                      </div>
                    ))}
                  {Object.values(item.breakdown).every((v) => v === 0) && (
                    <div className={styles.breakdownEmpty}>
                      No activity in this period.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function formatLabel(key: string): string {
  const map: Record<string, string> = {
    crops: "Crops Added",
    tasks: "Tasks Added",
    sell_crops: "Sell Crops Listed",
    labour_requests: "Labour Requests",
    machinery_bookings: "Machinery Booked",
    offers_purchases: "Offers/Purchases",
    applications: "Job Applications",
    machinery_listings: "Machinery Listed",
    bookings_received: "Bookings Received",
  };
  return map[key] || key;
}
