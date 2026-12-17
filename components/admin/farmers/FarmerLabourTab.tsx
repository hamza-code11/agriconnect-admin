// src/components/admin/farmers/FarmerLabourTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useFarmerLabourRequests } from "@/hooks/useFarmerDetail";
import type { JobApplicationDetail } from "@/types/farmer-detail";
import styles from "./FarmerLabourTab.module.css";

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

export default function FarmerLabourTab({ farmerId }: Props) {
  const { requests, isLoading, error } = useFarmerLabourRequests(farmerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const formatPayment = (amt: string, type: string) => {
    const n = Number(amt).toLocaleString();
    if (type === "per_day") return `PKR ${n} / day`;
    if (type === "per_hour") return `PKR ${n} / hour`;
    return `PKR ${n} (Fixed)`;
  };

  // ===== Overall stats (requests only) =====
  const totalRequests = requests.length;
  const openCount = requests.filter((r) => r.status === "open").length;
  const closedCount = requests.filter((r) => r.status === "closed").length;
  const completedCount = requests.filter((r) => r.status === "completed").length;
  const cancelledCount = requests.filter((r) => r.status === "cancelled").length;

  if (isLoading) {
    return <div className={styles.stateMsg}>Loading labour requests...</div>;
  }
  if (error) {
    return (
      <div className={styles.stateMsgError}>Failed to load labour requests.</div>
    );
  }
  if (requests.length === 0) {
    return (
      <div className={styles.emptyState}>
        This farmer has not posted any labour requests yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* ===== Overall stats bar (tab-level) — only requests breakdown ===== */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalRequests}</span>
            <span className={styles.statLabel}>Total Requests</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statOpen}`}>
              {openCount}
            </span>
            <span className={styles.statLabel}>Open</span>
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
            <span className={`${styles.statNum} ${styles.statClosed}`}>
              {closedCount}
            </span>
            <span className={styles.statLabel}>Closed</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statClosed}`}>
              {cancelledCount}
            </span>
            <span className={styles.statLabel}>Cancelled</span>
          </div>
        </div>
      </div>

      {/* ===== Request cards ===== */}
      <div className={styles.list}>
        {requests.map((r) => {
          const isOpen = !!expanded[r.id];
          const statusClass =
            r.status === "open"
              ? styles.statusOpen
              : r.status === "completed"
              ? styles.statusCompleted
              : styles.statusClosed;

          return (
            <div key={r.id} className={styles.card}>
              {/* Request header (clickable) */}
              <div className={styles.cardHeader} onClick={() => toggle(r.id)}>
                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.title}>{r.title}</span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {r.status}
                    </span>
                    {r.accept_offers && (
                      <span className={styles.acceptOffersBadge}>Accept Offers</span>
                    )}
                  </div>

                  <p className={styles.desc}>{r.description}</p>

                  <div className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Skills</span>
                      <span className={styles.metaValue}>
                        {r.skills.join(", ") || "None"}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Period</span>
                      <span className={styles.metaValue}>
                        {r.start_date}
                        {r.end_date ? ` to ${r.end_date}` : ""}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Hours</span>
                      <span className={styles.metaValue}>
                        {r.work_start_time} - {r.work_end_time}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Budget</span>
                      <span className={styles.metaValue}>
                        {formatPayment(r.budget_amount, r.payment_type)}
                      </span>
                    </div>
                    {r.location && (
                      <div className={styles.metaItem}>
                        <span className={styles.metaLabel}>Location</span>
                        <span className={styles.metaValue}>{r.location}</span>
                      </div>
                    )}
                  </div>

                  <div className={styles.dateRow}>
                    <span>Posted: {r.created_at}</span>
                    <span>Updated: {r.updated_at}</span>
                  </div>
                </div>

                <button className={styles.expandBtn}>
                  {isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
                </button>
              </div>

              {/* Applications expanded */}
              {isOpen && (
                <div className={styles.applicationsArea}>
                  {/* Per-request stats bar — expanded view only */}
                  <div className={styles.statsBar}>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{r.total_applications}</span>
                      <span className={styles.statLabel}>Total</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{r.apply_count}</span>
                      <span className={styles.statLabel}>Applied</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{r.offer_count}</span>
                      <span className={styles.statLabel}>Offers</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statPending}`}>
                        {r.pending_count}
                      </span>
                      <span className={styles.statLabel}>Pending</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statAccepted}`}>
                        {r.accepted_count}
                      </span>
                      <span className={styles.statLabel}>Accepted</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statRejected}`}>
                        {r.rejected_count}
                      </span>
                      <span className={styles.statLabel}>Rejected</span>
                    </div>
                  </div>

                  {r.applications.length === 0 ? (
                    <div className={styles.noApps}>
                      No applications or offers received yet.
                    </div>
                  ) : (
                    <div className={styles.appsList}>
                      {r.applications.map((app: JobApplicationDetail) => {
                        const appStatusClass =
                          app.status === "accepted"
                            ? styles.appStatusAccepted
                            : app.status === "rejected"
                            ? styles.appStatusRejected
                            : styles.appStatusPending;

                        const profile = app.labour.profile;

                        return (
                          <div key={app.id} className={styles.appCard}>
                            <div className={styles.appHeader}>
                              <AppImage
                                src={app.labour.avatar}
                                alt={app.labour.name}
                                className={styles.labourAvatar}
                                fallbackText={app.labour.name.charAt(0).toUpperCase()}
                              />
                              <div className={styles.labourInfo}>
                                <div className={styles.labourNameRow}>
                                  <span className={styles.labourName}>
                                    {app.labour.name}
                                  </span>
                                  <span
                                    className={`${styles.appTypeBadge} ${
                                      app.type === "offer"
                                        ? styles.typeOffer
                                        : styles.typeApply
                                    }`}
                                  >
                                    {app.type === "offer" ? "Offer" : "Applied"}
                                  </span>
                                  <span
                                    className={`${styles.appStatusBadge} ${appStatusClass}`}
                                  >
                                    {app.status}
                                  </span>
                                </div>
                                <div className={styles.labourContact}>
                                  <span>{app.labour.email}</span>
                                  <span>{app.labour.phone}</span>
                                </div>
                              </div>
                            </div>

                            <div className={styles.appDetailGrid}>
                              {app.type === "offer" && app.offered_amount && (
                                <div className={styles.appDetailItem}>
                                  <span className={styles.appDetailLabel}>
                                    Offered Amount
                                  </span>
                                  <span className={styles.appDetailValue}>
                                    PKR {Number(app.offered_amount).toLocaleString()}
                                  </span>
                                </div>
                              )}
                              <div className={styles.appDetailItem}>
                                <span className={styles.appDetailLabel}>Applied</span>
                                <span className={styles.appDetailValue}>
                                  {app.created_at}
                                </span>
                              </div>
                              <div className={styles.appDetailItem}>
                                <span className={styles.appDetailLabel}>Updated</span>
                                <span className={styles.appDetailValue}>
                                  {app.updated_at}
                                </span>
                              </div>
                            </div>

                            {app.message && (
                              <div className={styles.appMessage}>
                                <span className={styles.appDetailLabel}>
                                  Message
                                </span>
                                <span className={styles.appMessageText}>
                                  "{app.message}"
                                </span>
                              </div>
                            )}

                            {profile && (
                              <div className={styles.profileSection}>
                                <div className={styles.profileTitle}>
                                  Labour Profile
                                </div>
                                <div className={styles.profileGrid}>
                                  {profile.skills.length > 0 && (
                                    <div className={styles.appDetailItem}>
                                      <span className={styles.appDetailLabel}>
                                        Skills
                                      </span>
                                      <span className={styles.appDetailValue}>
                                        {profile.skills.join(", ")}
                                      </span>
                                    </div>
                                  )}
                                  {profile.location && (
                                    <div className={styles.appDetailItem}>
                                      <span className={styles.appDetailLabel}>
                                        Location
                                      </span>
                                      <span className={styles.appDetailValue}>
                                        {profile.location}
                                      </span>
                                    </div>
                                  )}
                                  {profile.work_start_time &&
                                    profile.work_end_time && (
                                      <div className={styles.appDetailItem}>
                                        <span className={styles.appDetailLabel}>
                                          Working Hours
                                        </span>
                                        <span className={styles.appDetailValue}>
                                          {profile.work_start_time} -{" "}
                                          {profile.work_end_time}
                                        </span>
                                      </div>
                                    )}
                                  {profile.price_amount && (
                                    <div className={styles.appDetailItem}>
                                      <span className={styles.appDetailLabel}>
                                        Expected Rate
                                      </span>
                                      <span className={styles.appDetailValue}>
                                        PKR{" "}
                                        {Number(
                                          profile.price_amount
                                        ).toLocaleString()}{" "}
                                        /{" "}
                                        {profile.price_type === "per_day"
                                          ? "day"
                                          : "hour"}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                {profile.about && (
                                  <div className={styles.profileAbout}>
                                    <span className={styles.appDetailLabel}>
                                      About
                                    </span>
                                    <span className={styles.appMessageText}>
                                      {profile.about}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}

                            {!profile && (
                              <div className={styles.noProfile}>
                                This labour has not set up a profile yet.
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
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
