// src/components/admin/dashboard/DashboardCharts.tsx
"use client";

import { useState } from "react";
import styles from "./DashboardCharts.module.css";

// Filter ke hisab se Dummy Data (Aap isko API se replace kar sakte hain)
const getChartData = (filter: string) => {
  switch (filter) {
    case "today":
      return [
        { label: "12 AM", value: 10 }, { label: "4 AM", value: 5 }, { label: "8 AM", value: 25 },
        { label: "12 PM", value: 40 }, { label: "4 PM", value: 35 }, { label: "8 PM", value: 20 },
      ];
    case "weekly":
      return [
        { label: "Mon", value: 120 }, { label: "Tue", value: 150 }, { label: "Wed", value: 100 },
        { label: "Thu", value: 180 }, { label: "Fri", value: 200 }, { label: "Sat", value: 90 }, { label: "Sun", value: 70 },
      ];
    case "monthly":
      return [
        { label: "Week 1", value: 800 }, { label: "Week 2", value: 1200 }, { label: "Week 3", value: 950 }, { label: "Week 4", value: 1500 },
      ];
    case "yearly":
      return [
        { label: "Jan", value: 3000 }, { label: "Feb", value: 3500 }, { label: "Mar", value: 4000 },
        { label: "Apr", value: 3800 }, { label: "May", value: 4200 }, { label: "Jun", value: 4500 },
        { label: "Jul", value: 4800 }, { label: "Aug", value: 4100 }, { label: "Sep", value: 3900 },
        { label: "Oct", value: 4300 }, { label: "Nov", value: 4600 }, { label: "Dec", value: 5000 },
      ];
    case "custom":
      return [
        { label: "Day 1", value: 50 }, { label: "Day 2", value: 80 }, { label: "Day 3", value: 120 },
        { label: "Day 4", value: 90 }, { label: "Day 5", value: 150 },
      ];
    default:
      return [];
  }
};

export default function DashboardCharts() {
  const [filter, setFilter] = useState("weekly");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const data = getChartData(filter);
  
  // Maximum value nikalna chart scaling ke liye
  const maxValue = Math.max(...data.map(d => d.value), 10);

  return (
    <div className={styles.wrapper}>
      {/* Header & Filters */}
      <div className={styles.header}>
        <h3 className={styles.title}>User Registrations</h3>
        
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

      {/* Bar Chart Area */}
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
          {data.map((item, idx) => {
            const heightPercent = (item.value / maxValue) * 100;
            return (
              <div key={idx} className={styles.barWrapper}>
                <div className={styles.barTrack}>
                  <div 
                    className={styles.barFill} 
                    style={{ height: `${heightPercent}%` }}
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
    </div>
  );
}
