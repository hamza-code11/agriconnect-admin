// src/components/admin/farmers/FarmerMachineryTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useFarmerMachineryBookings } from "@/hooks/useFarmerDetail";
import type { FarmerMachineryBooking } from "@/types/farmer-detail";
import styles from "./FarmerMachineryTab.module.css";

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

export default function FarmerMachineryTab({ farmerId }: Props) {
  const { bookings, isLoading, error } = useFarmerMachineryBookings(farmerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const totalBookings = bookings.length;
  const bookedCount = bookings.filter((b) => b.status === "booked").length;
  const completedCount = bookings.filter((b) => b.status === "completed").length;
  const cancelledCount = bookings.filter((b) => b.status === "cancelled").length;
  const totalSpent = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + Number(b.total_amount), 0);

  if (isLoading) return <div className={styles.stateMsg}>Loading bookings...</div>;
  if (error) return <div className={styles.stateMsgError}>Failed to load bookings.</div>;
  if (bookings.length === 0) {
    return (
      <div className={styles.emptyState}>
        This farmer has not booked any machinery yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{totalBookings}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={`${styles.statNum} ${styles.statBooked}`}>{bookedCount}</span>
          <span className={styles.statLabel}>Booked</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={`${styles.statNum} ${styles.statCompleted}`}>{completedCount}</span>
          <span className={styles.statLabel}>Completed</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={`${styles.statNum} ${styles.statCancelled}`}>{cancelledCount}</span>
          <span className={styles.statLabel}>Cancelled</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>PKR {totalSpent.toLocaleString()}</span>
          <span className={styles.statLabel}>Total Spent</span>
        </div>
      </div>

      {/* Booking cards */}
      <div className={styles.list}>
        {bookings.map((b: FarmerMachineryBooking) => {
          const isOpen = !!expanded[b.id];
          const statusClass =
            b.status === "booked"
              ? styles.statusBooked
              : b.status === "completed"
              ? styles.statusCompleted
              : styles.statusCancelled;

          return (
            <div key={b.id} className={styles.card}>
              {/* Header — collapsed view */}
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
                      <span className={styles.metaLabel}>Location</span>
                      <span className={styles.metaValue}>{b.machinery.location}</span>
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

              {/* Expanded detail */}
              {isOpen && (
                <div className={styles.detailArea}>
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
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Price Per Day</span>
                        <span className={styles.detailValue}>
                          PKR {Number(b.price_per_day).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Listed On</span>
                        <span className={styles.detailValue}>
                          {b.machinery.created_at || "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Booking detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Booking Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Start Date</span>
                        <span className={styles.detailValue}>{b.start_date}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>End Date</span>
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
                        <span className={styles.detailLabel}>Last Updated</span>
                        <span className={styles.detailValue}>{b.updated_at}</span>
                      </div>
                    </div>
                  </div>

                  {/* Provider info */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Provider Details</div>
                    <div className={styles.providerCard}>
                      <AppImage
                        src={b.provider.avatar}
                        alt={b.provider.name}
                        className={styles.providerAvatar}
                        fallbackText={b.provider.name.charAt(0).toUpperCase()}
                      />
                      <div className={styles.providerInfo}>
                        <div className={styles.providerName}>{b.provider.name}</div>
                        <div className={styles.providerMeta}>
                          <span>{b.provider.email}</span>
                          <span>{b.provider.phone}</span>
                        </div>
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
