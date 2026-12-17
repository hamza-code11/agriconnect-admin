// src/components/admin/labours/LabourApplicationsTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useLabourApplications } from "@/hooks/useLabourDetail";
import type { LabourApplication } from "@/types/labour-detail";
import styles from "./LabourApplicationsTab.module.css";

type Props = { labourId: string };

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

export default function LabourApplicationsTab({ labourId }: Props) {
  const { applications, isLoading, error } = useLabourApplications(labourId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // Stats
  const total = applications.length;
  const pending = applications.filter((a) => a.status === "pending").length;
  const accepted = applications.filter((a) => a.status === "accepted").length;
  const rejected = applications.filter((a) => a.status === "rejected").length;
  const applyCount = applications.filter((a) => a.type === "apply").length;
  const offerCount = applications.filter((a) => a.type === "offer").length;

  if (isLoading) return <div className={styles.stateMsg}>Loading applications...</div>;
  if (error) return <div className={styles.stateMsgError}>Failed to load applications.</div>;
  if (applications.length === 0) {
    return (
      <div className={styles.emptyState}>
        This labour has not applied to any jobs yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Stats bar */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{total}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{applyCount}</span>
            <span className={styles.statLabel}>Applied</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{offerCount}</span>
            <span className={styles.statLabel}>Offers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statPending}`}>{pending}</span>
            <span className={styles.statLabel}>Pending</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statAccepted}`}>{accepted}</span>
            <span className={styles.statLabel}>Accepted</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statRejected}`}>{rejected}</span>
            <span className={styles.statLabel}>Rejected</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className={styles.list}>
        {applications.map((a: LabourApplication) => {
          const isOpen = !!expanded[a.id];
          const statusClass =
            a.status === "accepted"
              ? styles.statusAccepted
              : a.status === "rejected"
              ? styles.statusRejected
              : styles.statusPending;

          return (
            <div key={a.id} className={styles.card}>
              <div className={styles.cardHeader} onClick={() => toggle(a.id)}>
                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.name}>{a.hire_request.title}</span>
                    <span
                      className={`${styles.typeBadge} ${
                        a.type === "offer" ? styles.typeOffer : styles.typeApply
                      }`}
                    >
                      {a.type === "offer" ? "Offer" : "Applied"}
                    </span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {a.status}
                    </span>
                  </div>

                  <div className={styles.metaGrid}>
                    {a.type === "offer" && a.offered_amount && (
                      <div className={styles.metaItem}>
                        <span className={styles.metaLabel}>Offered Amount</span>
                        <span className={styles.metaValue}>
                          PKR {Number(a.offered_amount).toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Job Period</span>
                      <span className={styles.metaValue}>
                        {a.hire_request.start_date}
                        {a.hire_request.end_date
                          ? ` to ${a.hire_request.end_date}`
                          : ""}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Budget</span>
                      <span className={styles.metaValue}>
                        PKR {Number(a.hire_request.budget_amount).toLocaleString()}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Farmer</span>
                      <span className={styles.metaValue}>{a.farmer.name}</span>
                    </div>
                  </div>

                  <div className={styles.dateRow}>
                    <span>Applied: {a.created_at}</span>
                    <span>Updated: {a.updated_at}</span>
                  </div>
                </div>

                <button className={styles.expandBtn}>
                  {isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
                </button>
              </div>

              {isOpen && (
                <div className={styles.detailArea}>
                  {/* Farmer info */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Farmer Details</div>
                    <div className={styles.farmerCard}>
                      <AppImage
                        src={a.farmer.avatar}
                        alt={a.farmer.name}
                        className={styles.farmerAvatar}
                        fallbackText={a.farmer.name.charAt(0).toUpperCase()}
                      />
                      <div className={styles.farmerInfo}>
                        <div className={styles.farmerName}>{a.farmer.name}</div>
                        <div className={styles.farmerMeta}>
                          <span>{a.farmer.email}</span>
                          <span>{a.farmer.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Job details */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Job Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Title</span>
                        <span className={styles.detailValue}>{a.hire_request.title}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Skills</span>
                        <span className={styles.detailValue}>
                          {a.hire_request.skills.join(", ") || "None"}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Work Hours</span>
                        <span className={styles.detailValue}>
                          {a.hire_request.work_start_time} - {a.hire_request.work_end_time}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Job Status</span>
                        <span className={styles.detailValue}>{a.hire_request.status}</span>
                      </div>
                      {a.hire_request.location && (
                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}>Location</span>
                          <span className={styles.detailValue}>{a.hire_request.location}</span>
                        </div>
                      )}
                    </div>
                    <div className={styles.descriptionBox}>
                      <span className={styles.detailLabel}>Description</span>
                      <p className={styles.descriptionText}>{a.hire_request.description}</p>
                    </div>
                  </div>

                  {/* Application detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Application Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Type</span>
                        <span className={styles.detailValue}>
                          {a.type === "offer" ? "Custom Offer" : "Direct Apply"}
                        </span>
                      </div>
                      {a.offered_amount && (
                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}>Offered Amount</span>
                          <span className={styles.detailValue}>
                            PKR {Number(a.offered_amount).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Status</span>
                        <span className={styles.detailValue}>{a.status}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Applied On</span>
                        <span className={styles.detailValue}>{a.created_at}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Updated</span>
                        <span className={styles.detailValue}>{a.updated_at}</span>
                      </div>
                    </div>

                    {a.message && (
                      <div className={styles.messageBox}>
                        <span className={styles.detailLabel}>Message</span>
                        <span className={styles.messageText}>"{a.message}"</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
