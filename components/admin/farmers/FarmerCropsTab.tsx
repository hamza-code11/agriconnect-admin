// src/components/admin/farmers/FarmerCropsTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useFarmerCrops } from "@/hooks/useFarmerDetail";
import type { FarmerCropTask } from "@/types/farmer-detail";
import styles from "./FarmerCropsTab.module.css";

type Props = { farmerId: string };

const Icons = {
  ChevronDown: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  ),
};

export default function FarmerCropsTab({ farmerId }: Props) {
  const { crops, isLoading, error } = useFarmerCrops(farmerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // ===== Overall stats (crops breakdown) =====
  const totalCrops = crops.length;
  const completedCount = crops.filter((c) => c.status === "completed").length;
  const processingCount = crops.filter((c) => c.status === "processing").length;
  const pendingCount = crops.filter((c) => c.status === "pending").length;

  if (isLoading) {
    return <div className={styles.stateMsg}>Loading crops...</div>;
  }

  if (error) {
    return <div className={styles.stateMsgError}>Failed to load crops.</div>;
  }

  if (crops.length === 0) {
    return (
      <div className={styles.emptyState}>
        This farmer has not added any crops yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* ===== Top-level overall stats bar ===== */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalCrops}</span>
            <span className={styles.statLabel}>Total Crops</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statCompleted}`}>
              {completedCount}
            </span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statProcessing}`}>
              {processingCount}
            </span>
            <span className={styles.statLabel}>Processing</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statPending}`}>
              {pendingCount}
            </span>
            <span className={styles.statLabel}>Pending</span>
          </div>
        </div>
      </div>

      {/* ===== Crops list ===== */}
      <div className={styles.list}>
        {crops.map((crop) => {
          const isOpen = !!expanded[crop.id];
          const statusClass =
            crop.status === "completed"
              ? styles.statusCompleted
              : crop.status === "processing"
              ? styles.statusProcessing
              : styles.statusPending;

          return (
            <div key={crop.id} className={styles.cropCard}>
              <div className={styles.cropHeader} onClick={() => toggle(crop.id)}>
                <div className={styles.cropMain}>
                  <AppImage
                    src={crop.image}
                    alt={crop.name}
                    className={styles.cropImg}
                    fallbackText={crop.name.charAt(0).toUpperCase()}
                  />
                  <div className={styles.cropInfo}>
                    <div className={styles.cropNameRow}>
                      <span className={styles.cropName}>{crop.name}</span>
                      <span className={`${styles.statusBadge} ${statusClass}`}>
                        {crop.status}
                      </span>
                    </div>
                    <span className={styles.cropType}>{crop.crop_type}</span>
                    <div className={styles.cropMeta}>
                      <span>Sown: {crop.sowing_date || "N/A"}</span>
                      <span>Harvest: {crop.expected_harvest_date || "N/A"}</span>
                      <span>Added: {crop.created_at}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.cropRight}>
                  <div className={styles.taskSummary}>
                    {crop.tasks_count > 0
                      ? `${crop.tasks_completed}/${crop.tasks_count} tasks done`
                      : "No tasks"}
                  </div>
                  <button className={styles.expandBtn}>
                    {isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className={styles.tasksArea}>
                  {crop.tasks.length === 0 ? (
                    <div className={styles.noTasks}>No tasks added for this crop.</div>
                  ) : (
                    <table className={styles.tasksTable}>
                      <thead>
                        <tr>
                          <th>Task</th>
                          <th>Type</th>
                          <th>Schedule</th>
                          <th>Time</th>
                          <th>Status</th>
                          <th>Added</th>
                        </tr>
                      </thead>
                      <tbody>
                        {crop.tasks.map((t: FarmerCropTask) => (
                          <tr key={t.id}>
                            <td>
                              <span className={styles.taskTitle}>{t.title}</span>
                            </td>
                            <td>
                              <span className={styles.taskTypeBadge}>
                                {t.type === "one_time" ? "One-time" : "Regular"}
                              </span>
                            </td>
                            <td>
                              {t.type === "one_time"
                                ? t.due_date || "-"
                                : `${t.start_date || "-"} to ${t.end_date || "-"}`}
                            </td>
                            <td>{t.task_time}</td>
                            <td>
                              <span
                                className={`${styles.taskStatus} ${
                                  t.is_completed ? styles.taskCompleted : styles.taskPending
                                }`}
                              >
                                {t.is_completed ? "Completed" : "Pending"}
                              </span>
                            </td>
                            <td className={styles.muted}>{t.created_at}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
