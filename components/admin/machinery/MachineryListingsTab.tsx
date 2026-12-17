// src/components/admin/machinery/MachineryListingsTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useMachineryProviderMachinery } from "@/hooks/useMachineryDetail";
import type { MachineryBookingDetail } from "@/types/machinery-detail";
import styles from "./MachineryListingsTab.module.css";

type Props = { providerId: string };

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

export default function MachineryListingsTab({ providerId }: Props) {
  const { machineries, isLoading, error } = useMachineryProviderMachinery(providerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // Overall stats
  const totalMachinery = machineries.length;
  const totalBookings = machineries.reduce((s, m) => s + m.total_bookings, 0);
  const totalRevenue = machineries.reduce((s, m) => s + Number(m.total_revenue), 0);

  if (isLoading) return <div className={styles.stateMsg}>Loading machinery...</div>;
  if (error) return <div className={styles.stateMsgError}>Failed to load machinery.</div>;
  if (machineries.length === 0) {
    return (
      <div className={styles.emptyState}>
        This provider has not listed any machinery yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Top stats */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalMachinery}</span>
            <span className={styles.statLabel}>Total Machinery</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalBookings}</span>
            <span className={styles.statLabel}>Total Bookings</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>PKR {totalRevenue.toLocaleString()}</span>
            <span className={styles.statLabel}>Total Revenue</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className={styles.list}>
        {machineries.map((m) => {
          const isOpen = !!expanded[m.id];
          const statusClass =
            m.status === "available" ? styles.statusAvailable : styles.statusBooked;

          return (
            <div key={m.id} className={styles.card}>
              <div className={styles.cardHeader} onClick={() => toggle(m.id)}>
                <AppImage
                  src={m.image}
                  alt={m.name}
                  className={styles.img}
                  fallbackText={m.name.charAt(0).toUpperCase()}
                />
                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.name}>{m.name}</span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {m.status}
                    </span>
                  </div>

                  <div className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Location</span>
                      <span className={styles.metaValue}>{m.location}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Price Per Day</span>
                      <span className={styles.metaValue}>
                        PKR {Number(m.price_per_day).toLocaleString()}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Total Bookings</span>
                      <span className={styles.metaValue}>{m.total_bookings}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Revenue</span>
                      <span className={styles.metaValue}>
                        PKR {Number(m.total_revenue).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className={styles.dateRow}>
                    <span>Listed: {m.created_at}</span>
                    <span>Updated: {m.updated_at}</span>
                  </div>
                </div>

                <button className={styles.expandBtn}>
                  {isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
                </button>
              </div>

              {isOpen && (
                <div className={styles.detailArea}>
                  {/* Stats bar (expanded only) */}
                  <div className={styles.statsBar}>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{m.total_bookings}</span>
                      <span className={styles.statLabel}>Total</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statBooked}`}>
                        {m.booked_count}
                      </span>
                      <span className={styles.statLabel}>Booked</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statCompleted}`}>
                        {m.completed_count}
                      </span>
                      <span className={styles.statLabel}>Completed</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statCancelled}`}>
                        {m.cancelled_count}
                      </span>
                      <span className={styles.statLabel}>Cancelled</span>
                    </div>
                  </div>

                  {m.bookings.length === 0 ? (
                    <div className={styles.noBookings}>
                      No bookings received for this machine yet.
                    </div>
                  ) : (
                    <div className={styles.bookingsList}>
                      {m.bookings.map((b: MachineryBookingDetail) => {
                        const bStatusClass =
                          b.status === "booked"
                            ? styles.statusBooked
                            : b.status === "completed"
                            ? styles.statusCompleted
                            : styles.statusCancelled;

                        return (
                          <div key={b.id} className={styles.bookingCard}>
                            <div className={styles.bookingHeader}>
                              <AppImage
                                src={b.farmer.avatar}
                                alt={b.farmer.name}
                                className={styles.farmerAvatar}
                                fallbackText={b.farmer.name.charAt(0).toUpperCase()}
                              />
                              <div className={styles.farmerInfo}>
                                <div className={styles.farmerNameRow}>
                                  <span className={styles.farmerName}>{b.farmer.name}</span>
                                  <span className={`${styles.statusBadge} ${bStatusClass}`}>
                                    {b.status}
                                  </span>
                                </div>
                                <div className={styles.farmerContact}>
                                  <span>{b.farmer.email}</span>
                                  <span>{b.farmer.phone}</span>
                                </div>
                              </div>
                            </div>

                            <div className={styles.bookingDetailGrid}>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>Start</span>
                                <span className={styles.bookingDetailValue}>{b.start_date}</span>
                              </div>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>End</span>
                                <span className={styles.bookingDetailValue}>{b.end_date}</span>
                              </div>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>Days</span>
                                <span className={styles.bookingDetailValue}>{b.total_days}</span>
                              </div>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>Total</span>
                                <span className={styles.bookingDetailValue}>
                                  PKR {Number(b.total_amount).toLocaleString()}
                                </span>
                              </div>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>Code</span>
                                <span className={styles.bookingDetailValue}>{b.booking_code}</span>
                              </div>
                              <div className={styles.bookingDetailItem}>
                                <span className={styles.bookingDetailLabel}>Booked On</span>
                                <span className={styles.bookingDetailValue}>{b.created_at}</span>
                              </div>
                            </div>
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
