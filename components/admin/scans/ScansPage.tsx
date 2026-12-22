// src/components/admin/scans/ScansPage.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Pagination from "@/components/global/Pagination";
import AppImage from "@/components/ui/AppImage";
import { useAdminScans } from "@/hooks/useAdminScans";
import { useDebounce } from "@/hooks/useDebounce";
import type { AdminScan } from "@/types/admin-scan";
import styles from "./ScansPage.module.css";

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

const ITEMS_PER_PAGE = 5;

const ROLE_LABELS: Record<string, string> = {
  farmer: "Farmer",
  buyer: "Buyer",
  labourer: "Labour",
  machinery_provider: "Machinery",
};

const SEVERITY_LABELS: Record<string, string> = {
  none: "Healthy",
  mild: "Mild",
  moderate: "Moderate",
  severe: "Severe",
  unknown: "Unknown",
};

export default function ScansPage() {
  const router = useRouter();

  const {
    scans,
    isLoading,
    totalPages,
    totalItems,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    roleFilter,
    updateRoleFilter,
    handleDelete,
    isDeleting,
  } = useAdminScans();

  const [inputValue, setInputValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(inputValue, 500);

  useEffect(() => {
    updateSearch(debouncedSearch);
  }, [debouncedSearch, updateSearch]);

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
          Loading scans...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>AI Crop Scans</h1>
        <p className={styles.subtitle}>
          View all AI scan history across every user role.
        </p>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <Icons.Search />
        <input
          type="text"
          placeholder="Search by crop, disease, or user..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Filters — row 2: role */}
      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>Role:</span>
        {[
          { key: "all", label: "All" },
          { key: "Farmer", label: "Farmer" },
          { key: "Buyer", label: "Buyer" },
          { key: "Labour", label: "Labour" },
          { key: "Machinery", label: "Machinery" },
        ].map((t) => (
          <button
            key={t.key}
            className={`${styles.chip} ${roleFilter === t.key ? styles.chipActive : ""}`}
            onClick={() => updateRoleFilter(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>SCAN</div>
          <div>USER</div>
          <div>ROLE</div>
          <div>RESULT</div>
          <div>SEVERITY</div>
          <div>DATE</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {scans.length === 0 ? (
          <div className={styles.emptyState}>No scans found.</div>
        ) : (
          scans.map((s: AdminScan) => {
            const statusClass = s.is_healthy
              ? styles.statusHealthy
              : styles.statusDisease;
            const severityClass =
              s.severity === "severe"
                ? styles.sevSevere
                : s.severity === "moderate"
                ? styles.sevModerate
                : s.severity === "mild"
                ? styles.sevMild
                : styles.sevNone;

            return (
              <div key={s.id} className={styles.tableRow}>
                <div className={styles.scanCell}>
                  <AppImage
                    src={s.image}
                    alt={s.crop_name || "Scan"}
                    className={styles.scanThumb}
                    fallbackText="?"
                  />
                  <div className={styles.scanInfo}>
                    <div className={styles.cropName}>{s.crop_name || "Unknown"}</div>
                    <div className={styles.diseaseName}>
                      {s.disease_name || s.prediction}
                    </div>
                    <div className={styles.confidence}>{s.confidence.toFixed(1)}%</div>
                  </div>
                </div>

                <div className={styles.userCell}>
                  <AppImage
                    src={s.user.avatar}
                    alt={s.user.name}
                    className={styles.userAvatar}
                    fallbackText={s.user.name.charAt(0).toUpperCase()}
                  />
                  <div className={styles.userInfo}>
                    <div className={styles.userName}>{s.user.name}</div>
                    <div className={styles.userEmail}>{s.user.email}</div>
                  </div>
                </div>

                <div>
                  <span className={styles.roleBadge}>
                    {ROLE_LABELS[s.user.role] || s.user.role}
                  </span>
                </div>

                <div>
                  <span className={`${styles.statusBadge} ${statusClass}`}>
                    {s.is_healthy ? "Healthy" : "Disease"}
                  </span>
                </div>

                <div>
                  <span className={`${styles.severityBadge} ${severityClass}`}>
                    {SEVERITY_LABELS[s.severity] || s.severity}
                  </span>
                </div>

                <div className={styles.dateCell}>{s.created_at}</div>

                <div className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => router.push(`/scans/${s.id}`)}
                    title="View Report"
                  >
                    <Icons.Eye />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => handleDelete(s)}
                    disabled={isDeleting}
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
