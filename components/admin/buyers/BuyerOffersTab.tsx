// src/components/admin/buyers/BuyerOffersTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useBuyerOffers } from "@/hooks/useBuyerDetail";
import type { BuyerOffer } from "@/types/buyer-detail";
import styles from "./BuyerOffersTab.module.css";

type Props = { buyerId: string };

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

export default function BuyerOffersTab({ buyerId }: Props) {
  const { offers, isLoading, error } = useBuyerOffers(buyerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // ===== Overall stats =====
  const totalOffers = offers.length;
  const pendingCount = offers.filter((o) => o.status === "pending").length;
  const acceptedCount = offers.filter((o) => o.status === "accepted").length;
  const rejectedCount = offers.filter((o) => o.status === "rejected").length;
  const purchaseCount = offers.filter((o) => o.type === "purchase").length;
  const negotiationCount = offers.filter((o) => o.type === "offer").length;

  if (isLoading) return <div className={styles.stateMsg}>Loading offers...</div>;
  if (error) return <div className={styles.stateMsgError}>Failed to load offers.</div>;
  if (offers.length === 0) {
    return (
      <div className={styles.emptyState}>
        This buyer has not made any offers or purchases yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* ===== Top stats bar ===== */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalOffers}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{purchaseCount}</span>
            <span className={styles.statLabel}>Purchases</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{negotiationCount}</span>
            <span className={styles.statLabel}>Offers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statPending}`}>
              {pendingCount}
            </span>
            <span className={styles.statLabel}>Pending</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statAccepted}`}>
              {acceptedCount}
            </span>
            <span className={styles.statLabel}>Accepted</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statRejected}`}>
              {rejectedCount}
            </span>
            <span className={styles.statLabel}>Rejected</span>
          </div>
        </div>
      </div>

      {/* ===== Offers cards ===== */}
      <div className={styles.list}>
        {offers.map((o: BuyerOffer) => {
          const isOpen = !!expanded[o.id];
          const statusClass =
            o.status === "accepted"
              ? styles.statusAccepted
              : o.status === "rejected"
              ? styles.statusRejected
              : styles.statusPending;

          return (
            <div key={o.id} className={styles.card}>
              <div className={styles.cardHeader} onClick={() => toggle(o.id)}>
                <AppImage
                  src={o.sell_crop.image}
                  alt={o.sell_crop.crop_name}
                  className={styles.img}
                  fallbackText={o.sell_crop.crop_name.charAt(0).toUpperCase()}
                />

                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.name}>{o.sell_crop.crop_name}</span>
                    <span
                      className={`${styles.typeBadge} ${
                        o.type === "offer" ? styles.typeOffer : styles.typePurchase
                      }`}
                    >
                      {o.type === "offer" ? "Offer" : "Purchase"}
                    </span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {o.status}
                    </span>
                  </div>

                  <div className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Crop Type</span>
                      <span className={styles.metaValue}>{o.sell_crop.crop_type}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Requested Qty</span>
                      <span className={styles.metaValue}>{o.requested_quantity}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Offered Price</span>
                      <span className={styles.metaValue}>
                        PKR {Number(o.offered_price).toLocaleString()}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Listed Price</span>
                      <span className={styles.metaValue}>
                        PKR {Number(o.sell_crop.expected_price).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className={styles.dateRow}>
                    <span>Sent: {o.created_at}</span>
                    <span>Updated: {o.updated_at}</span>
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
                        src={o.farmer.avatar}
                        alt={o.farmer.name}
                        className={styles.farmerAvatar}
                        fallbackText={o.farmer.name.charAt(0).toUpperCase()}
                      />
                      <div className={styles.farmerInfo}>
                        <div className={styles.farmerName}>{o.farmer.name}</div>
                        <div className={styles.farmerMeta}>
                          <span>{o.farmer.email}</span>
                          <span>{o.farmer.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Crop detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Crop Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Crop Name</span>
                        <span className={styles.detailValue}>{o.sell_crop.crop_name}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Crop Type</span>
                        <span className={styles.detailValue}>{o.sell_crop.crop_type}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Listed Qty</span>
                        <span className={styles.detailValue}>{o.sell_crop.quantity}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Listed Price</span>
                        <span className={styles.detailValue}>
                          PKR {Number(o.sell_crop.expected_price).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Crop Status</span>
                        <span className={styles.detailValue}>{o.sell_crop.status}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Negotiable</span>
                        <span className={styles.detailValue}>
                          {o.sell_crop.negotiable ? "Yes" : "No"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Offer detail */}
                  <div className={styles.detailBlock}>
                    <div className={styles.detailBlockTitle}>Offer Details</div>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Requested Quantity</span>
                        <span className={styles.detailValue}>{o.requested_quantity}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>
                          {o.type === "offer" ? "Offered Price" : "Listed Price"}
                        </span>
                        <span className={styles.detailValue}>
                          PKR {Number(o.offered_price).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Status</span>
                        <span className={styles.detailValue}>{o.status}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Sent</span>
                        <span className={styles.detailValue}>{o.created_at}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Updated</span>
                        <span className={styles.detailValue}>{o.updated_at}</span>
                      </div>
                    </div>

                    {o.message && (
                      <div className={styles.messageBox}>
                        <span className={styles.detailLabel}>Message</span>
                        <span className={styles.messageText}>"{o.message}"</span>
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
