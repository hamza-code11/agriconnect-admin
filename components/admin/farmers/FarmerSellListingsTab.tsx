// src/components/admin/farmers/FarmerSellListingsTab.tsx
"use client";

import { useState } from "react";
import AppImage from "@/components/ui/AppImage";
import { useFarmerSellCrops } from "@/hooks/useFarmerDetail";
import type { SellCropOfferDetail } from "@/types/farmer-detail";
import styles from "./FarmerSellListingsTab.module.css";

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

export default function FarmerSellListingsTab({ farmerId }: Props) {
  const { listings, isLoading, error } = useFarmerSellCrops(farmerId);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // ===== Overall stats (listings only) =====
  const totalListings = listings.length;
  const openCount = listings.filter((l) => l.status === "open").length;
  const soldCount = listings.filter((l) => l.status === "sold").length;
  const closedCount = listings.filter((l) => l.status === "closed").length;

  if (isLoading) {
    return <div className={styles.stateMsg}>Loading sell listings...</div>;
  }
  if (error) {
    return <div className={styles.stateMsgError}>Failed to load listings.</div>;
  }
  if (listings.length === 0) {
    return (
      <div className={styles.emptyState}>
        This farmer has not listed any crops for sale yet.
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* ===== Overall stats bar — only listings breakdown ===== */}
      <div className={styles.overallStats}>
        <div className={styles.overallStatRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalListings}</span>
            <span className={styles.statLabel}>Total Listings</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statOpen}`}>{openCount}</span>
            <span className={styles.statLabel}>Open</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statSold}`}>{soldCount}</span>
            <span className={styles.statLabel}>Sold</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.statClosed}`}>{closedCount}</span>
            <span className={styles.statLabel}>Closed</span>
          </div>
        </div>
      </div>

      {/* ===== Listings cards ===== */}
      <div className={styles.list}>
        {listings.map((l) => {
          const isOpen = !!expanded[l.id];
          const statusClass =
            l.status === "open"
              ? styles.statusOpen
              : l.status === "sold"
              ? styles.statusSold
              : styles.statusClosed;

          return (
            <div key={l.id} className={styles.card}>
              <div className={styles.cardHeader} onClick={() => toggle(l.id)}>
                <AppImage
                  src={l.image}
                  alt={l.crop_name}
                  className={styles.img}
                  fallbackText={l.crop_name.charAt(0).toUpperCase()}
                />

                <div className={styles.info}>
                  <div className={styles.headerRow}>
                    <span className={styles.name}>{l.crop_name}</span>
                    <span className={`${styles.statusBadge} ${statusClass}`}>
                      {l.status}
                    </span>
                    {l.negotiable && (
                      <span className={styles.negotiableBadge}>Negotiable</span>
                    )}
                  </div>

                  <div className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Type</span>
                      <span className={styles.metaValue}>{l.crop_type}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Quantity</span>
                      <span className={styles.metaValue}>{l.quantity}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Expected Price</span>
                      <span className={styles.metaValue}>
                        PKR {Number(l.expected_price).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className={styles.dateRow}>
                    <span>Listed: {l.created_at}</span>
                    <span>Updated: {l.updated_at}</span>
                  </div>
                </div>

                <button className={styles.expandBtn}>
                  {isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
                </button>
              </div>

              {/* Offers detail — stats bar shown only when expanded */}
              {isOpen && (
                <div className={styles.offersArea}>
                  {/* Stats bar — per-listing (expanded view) */}
                  <div className={styles.statsBar}>
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{l.total_offers}</span>
                      <span className={styles.statLabel}>Total</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{l.purchase_count}</span>
                      <span className={styles.statLabel}>Purchases</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum}>{l.negotiation_count}</span>
                      <span className={styles.statLabel}>Offers</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statPending}`}>
                        {l.pending_count}
                      </span>
                      <span className={styles.statLabel}>Pending</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statAccepted}`}>
                        {l.accepted_count}
                      </span>
                      <span className={styles.statLabel}>Accepted</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={`${styles.statNum} ${styles.statRejected}`}>
                        {l.rejected_count}
                      </span>
                      <span className={styles.statLabel}>Rejected</span>
                    </div>
                  </div>

                  {l.offers.length === 0 ? (
                    <div className={styles.noOffers}>
                      No offers or purchases received yet.
                    </div>
                  ) : (
                    <div className={styles.offersList}>
                      {l.offers.map((o: SellCropOfferDetail) => {
                        const offerStatusClass =
                          o.status === "accepted"
                            ? styles.statusAccepted
                            : o.status === "rejected"
                            ? styles.statusRejected
                            : styles.statusPending;

                        return (
                          <div key={o.id} className={styles.offerCard}>
                            <div className={styles.offerHeader}>
                              <AppImage
                                src={o.buyer.avatar}
                                alt={o.buyer.name}
                                className={styles.buyerAvatar}
                                fallbackText={o.buyer.name.charAt(0).toUpperCase()}
                              />
                              <div className={styles.buyerInfo}>
                                <div className={styles.buyerNameRow}>
                                  <span className={styles.buyerName}>{o.buyer.name}</span>
                                  <span
                                    className={`${styles.offerTypeBadge} ${
                                      o.type === "offer"
                                        ? styles.typeOffer
                                        : styles.typePurchase
                                    }`}
                                  >
                                    {o.type === "offer" ? "Offer" : "Purchase"}
                                  </span>
                                  <span
                                    className={`${styles.offerStatusBadge} ${offerStatusClass}`}
                                  >
                                    {o.status}
                                  </span>
                                </div>
                                <div className={styles.buyerContact}>
                                  <span>{o.buyer.email}</span>
                                  <span>{o.buyer.phone}</span>
                                </div>
                              </div>
                            </div>

                            <div className={styles.offerDetailGrid}>
                              <div className={styles.offerDetailItem}>
                                <span className={styles.offerDetailLabel}>
                                  Requested Qty
                                </span>
                                <span className={styles.offerDetailValue}>
                                  {o.requested_quantity}
                                </span>
                              </div>
                              <div className={styles.offerDetailItem}>
                                <span className={styles.offerDetailLabel}>
                                  {o.type === "offer"
                                    ? "Offered Price"
                                    : "Listed Price"}
                                </span>
                                <span className={styles.offerDetailValue}>
                                  PKR {Number(o.offered_price).toLocaleString()}
                                </span>
                              </div>
                              <div className={styles.offerDetailItem}>
                                <span className={styles.offerDetailLabel}>Sent</span>
                                <span className={styles.offerDetailValue}>
                                  {o.created_at}
                                </span>
                              </div>
                              <div className={styles.offerDetailItem}>
                                <span className={styles.offerDetailLabel}>Updated</span>
                                <span className={styles.offerDetailValue}>
                                  {o.updated_at}
                                </span>
                              </div>
                            </div>

                            {o.message && (
                              <div className={styles.offerMessage}>
                                <span className={styles.offerDetailLabel}>
                                  Message
                                </span>
                                <span className={styles.offerMessageText}>
                                  "{o.message}"
                                </span>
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
