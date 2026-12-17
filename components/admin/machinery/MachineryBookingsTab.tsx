// src/components/admin/machinery/MachineryBookingsTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useMachineryProviderBookings } from "@/hooks/useMachineryDetail";
import type { ProviderBookingHistoryItem } from "@/types/machinery-detail";
import styles from "./MachineryBookingsTab.module.css";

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

export default function MachineryBookingsTab({ providerId }: Props) {
  const { bookings, isLoading, error } = useMachineryProviderBookings(providerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // Stats
  const total = bookings.length;
  const booked = bookings.filter((b) => b.status === "booked").length;
  const completed = bookings.filter((b) => b.status === "completed").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;
  const totalRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((s, b) => s + Number(b.total_amount), 0);

  if (isLoading) return <div className={styles.stateMsg}>Loading bookings...</div>;
  if (error) return <div className={styles.stateMsgError}>Failed to load bookings.</div>;
  if (bookings.length === 0) {
    return (
      <div className={styles.emptyState}>
        This provider has not received any bookings yet.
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
            <span className={`${styles.statNum} ${styles.statBooked}`}>{booked}</span>
            <span className={styles.statLabel}>Booked</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statCompleted}`}>{completed}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statCancelled}`}>{cancelled}</span>
            <span className={styles.statLabel}>Cancelled</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>PKR {totalRevenue.toLocaleString()}</span>
            <span className={styles.statLabel}>Total Revenue</span>
          </div>
        </div>
      </div>

      {/* Booking cards */}
      <div className={styles.list}>
        {bookings.map((b: ProviderBookingHistoryItem) => {
          const isOpen = !!expanded[b.id];
          const statusClass =
            b.status === "booked"
              ? styles.statusBooked
              : b.status === "completed"
              ? styles.statusCompleted
              : styles.statusCancelled;

          return (
            <div key={b.id} className={styles.card}>
              <div className={styles.cardHeader} onClick={() => toggle(b.id)}>
                <AppImage
                  src={b.machinery.image}
                  alt={b.machinery.name}
                  className={styles.img}
                  fallbackText={b.machinery.name.charAt(0).toUpperCase()}
                />
                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.name}>{b.machinery.name}</span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {b.status}
                    </span>
                  </div>

                  <div className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Farmer</span>
                      <span className={styles.metaValue}>{b.farmer.name}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Period</span>
                      <span className={styles.metaValue}>
                        {b.start_date} to {b.end_date}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Days</span>
                      <span className={styles.metaValue}>{b.total_days}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Total Amount</span>
                      <span className={styles.metaValue}>
                        PKR {Number(b.total_amount).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className={styles.dateRow}>
                    <span>Booked: {b.created_at}</span>
                    <span>Updated: {b.updated_at}</span>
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
                        src={b.farmer.avatar}
                        alt={b.farmer.name}
                        className={styles.farmerAvatar}
                        fallbackText={b.farmer.name.charAt(0).toUpperCase()}
                      />
                      <div className={styles.farmerInfo}>
                        <div className={styles.farmerName}>{b.farmer.name}</div>
                        <div className={styles.farmerMeta}>
                          <span>{b.farmer.email}</span>
                          <span>{b.farmer.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Machinery detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Machinery Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Name</span>
                        <span className={styles.detailValue}>{b.machinery.name}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Location</span>
                        <span className={styles.detailValue}>{b.machinery.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Booking detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Booking Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Start</span>
                        <span className={styles.detailValue}>{b.start_date}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>End</span>
                        <span className={styles.detailValue}>{b.end_date}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Total Days</span>
                        <span className={styles.detailValue}>{b.total_days}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Price Per Day</span>
                        <span className={styles.detailValue}>
                          PKR {Number(b.price_per_day).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Total Amount</span>
                        <span className={styles.detailValue}>
                          PKR {Number(b.total_amount).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Booking Code</span>
                        <span className={styles.detailValue}>{b.booking_code}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Status</span>
                        <span className={styles.detailValue}>{b.status}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Booked On</span>
                        <span className={styles.detailValue}>{b.created_at}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Updated</span>
                        <span className={styles.detailValue}>{b.updated_at}</span>
                      </div>
                    </div>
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
