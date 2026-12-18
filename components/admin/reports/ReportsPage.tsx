// src/components/admin/reports/ReportsPage.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Pagination from "@/components/global/Pagination";
import AppImage from "@/components/ui/AppImage";
import { useReports } from "@/hooks/useReports";
import { useDebounce } from "@/hooks/useDebounce";
import type { ReportItem } from "@/types/report";
import styles from "./ReportsPage.module.css";

const Icons = {
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  Trash: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
};

const TYPE_LABELS: Record<string, string> = {
  app_issue: "App Issue",
  user_issue: "User Issue",
  admin_issue: "Admin Issue",
  other: "Other",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  reviewing: "Reviewing",
  resolved: "Resolved",
  rejected: "Rejected",
};

const ITEMS_PER_PAGE = 10;

export default function ReportsPage() {
  const router = useRouter();
  const {
    reports,
    isLoading,
    totalPages,
    totalItems,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    statusFilter,
    updateStatusFilter,
    typeFilter,
    updateTypeFilter,
    counts,
    handleDelete,
    isActionLoading,
  } = useReports();

  const [inputValue, setInputValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(inputValue, 500);

  useEffect(() => {
    updateSearch(debouncedSearch);
  }, [debouncedSearch, updateSearch]);

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
          Loading reports...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Reports & Issues</h1>
        <p className={styles.subtitle}>
          Manage user reports and feedback. Review, respond, and resolve issues.
        </p>
      </div>

      <div className={styles.searchWrapper}>
        <Icons.Search />
        <input
          type="text"
          placeholder="Search by subject or description..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Status tabs */}
      <div className={styles.tabs}>
        {[
          { key: "all", label: "All" },
          { key: "pending", label: `Pending (${counts.pending})` },
          { key: "reviewing", label: `Reviewing (${counts.reviewing})` },
          { key: "resolved", label: `Resolved (${counts.resolved})` },
          { key: "rejected", label: `Rejected (${counts.rejected})` },
        ].map((tab) => (
          <button
            key={tab.key}
            className={`${styles.tab} ${statusFilter === tab.key ? styles.tabActive : ""}`}
            onClick={() => updateStatusFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Type filter */}
      <div className={styles.typeFilterRow}>
        <span className={styles.filterLabel}>Type:</span>
        {[
          { key: "all", label: "All" },
          { key: "app_issue", label: "App Issue" },
          { key: "user_issue", label: "User Issue" },
          { key: "admin_issue", label: "Admin Issue" },
          { key: "other", label: "Other" },
        ].map((t) => (
          <button
            key={t.key}
            className={`${styles.typeChip} ${typeFilter === t.key ? styles.typeChipActive : ""}`}
            onClick={() => updateTypeFilter(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>REPORT</div>
          <div>REPORTER</div>
          <div>TYPE</div>
          <div>STATUS</div>
          <div>DATE</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {reports.length === 0 ? (
          <div className={styles.emptyState}>
            {searchQuery ? `No reports matching "${searchQuery}"` : "No reports found."}
          </div>
        ) : (
          reports.map((r: ReportItem) => {
            const statusClass =
              r.status === "pending"
                ? styles.statusPending
                : r.status === "reviewing"
                ? styles.statusReviewing
                : r.status === "resolved"
                ? styles.statusResolved
                : styles.statusRejected;

            const typeClass =
              r.type === "app_issue"
                ? styles.typeApp
                : r.type === "user_issue"
                ? styles.typeUser
                : r.type === "admin_issue"
                ? styles.typeAdmin
                : styles.typeOther;

            return (
              <div key={r.id} className={styles.tableRow}>
                <div className={styles.reportCell}>
                  <div className={styles.subject}>{r.subject}</div>
                  <div className={styles.descPreview}>{r.description}</div>
                </div>

                <div className={styles.reporterCell}>
                  <AppImage
                    src={r.user.avatar}
                    alt={r.user.name}
                    className={styles.avatar}
                    fallbackText={r.user.name.charAt(0).toUpperCase()}
                  />
                  <div className={styles.reporterInfo}>
                    <div className={styles.reporterName}>{r.user.name}</div>
                    <div className={styles.reporterRole}>{r.user.role}</div>
                  </div>
                </div>

                <div>
                  <span className={`${styles.typeBadge} ${typeClass}`}>
                    {TYPE_LABELS[r.type]}
                  </span>
                </div>

                <div>
                  <span className={`${styles.statusBadge} ${statusClass}`}>
                    {STATUS_LABELS[r.status]}
                  </span>
                </div>

                <div className={styles.dateCell}>{r.created_at}</div>

                <div className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => router.push(`/reports/${r.id}`)}
                    title="View Report"
                  >
                    <Icons.Eye />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => handleDelete(r)}
                    disabled={isActionLoading}
                    title="Delete"
                  >
                    <Icons.Trash />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {totalPages > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
