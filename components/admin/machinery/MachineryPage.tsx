// src/components/admin/machinery/MachineryPage.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Pagination from "@/components/global/Pagination";
import AppImage from "@/components/ui/AppImage";
import { useMachineryProviders } from "@/hooks/useMachineryProviders";
import { useDebounce } from "@/hooks/useDebounce";
import styles from "./MachineryPage.module.css";

const Icons = {
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Dots: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"></circle>
      <circle cx="19" cy="12" r="1"></circle>
      <circle cx="5" cy="12" r="1"></circle>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  Ban: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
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

export default function MachineryPage() {
  const router = useRouter();

  const {
    providers,
    isLoading,
    isActionLoading,
    totalPages,
    totalItems,
    activeCount,
    suspendedCount,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    availabilityTab,
    updateAvailability,
    handleDelete,
    handleToggleStatus,
  } = useMachineryProviders();

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(inputValue, 500);

  useEffect(() => {
    updateSearch(debouncedSearch);
  }, [debouncedSearch, updateSearch]);

  useEffect(() => {
    const handleClick = () => setOpenMenuId(null);
    if (openMenuId) {
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
    }
  }, [openMenuId]);

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
          Loading machinery providers...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Machinery Management</h1>
        <p className={styles.subtitle}>
          Manage all registered machinery providers and their accounts.
        </p>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <Icons.Search />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${availabilityTab === "active" ? styles.tabActive : ""}`}
          onClick={() => updateAvailability("active")}
        >
          Active <span className={styles.badge}>{activeCount}</span>
        </button>
        <button
          className={`${styles.tab} ${availabilityTab === "suspended" ? styles.tabActive : ""}`}
          onClick={() => updateAvailability("suspended")}
        >
          Suspended <span className={styles.badge}>{suspendedCount}</span>
        </button>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>PROVIDER</div>
          <div>PHONE</div>
          <div>JOINED</div>
          <div>STATUS</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {providers.length === 0 ? (
          <div className={styles.emptyState}>
            {searchQuery
              ? `No machinery providers matching "${searchQuery}"`
              : "No machinery providers found."}
          </div>
        ) : (
          providers.map((provider) => (
            <div key={provider.id} className={styles.tableRow}>
              {/* Provider Info */}
              <div className={styles.machineCell}>
                <AppImage
                  src={provider.avatar}
                  alt={provider.name}
                  className={styles.machineImg}
                  fallbackText={provider.name.charAt(0).toUpperCase()}
                />
                <div className={styles.machineInfo}>
                  <div className={styles.machineName}>{provider.name}</div>
                  <div className={styles.machineType}>{provider.email}</div>
                </div>
              </div>

              {/* Phone */}
              <div className={styles.ownerCell}>{provider.phone || "-"}</div>

              {/* Joined */}
              <div className={styles.locationCell}>{provider.joinedDate || "-"}</div>

              {/* Status */}
              <div>
                <span
                  className={`${styles.statusBadge} ${
                    provider.isActive ? styles.statusAvailable : styles.statusMaintenance
                  }`}
                >
                  {provider.isActive ? "ACTIVE" : "SUSPENDED"}
                </span>
              </div>

              {/* Actions */}
              <div className={styles.actionsCell}>
                <button
                  className={styles.actionBtn}
                  onClick={() => router.push(`/machinery/${provider.id}`)}
                  title="View Details"
                >
                  <Icons.Eye />
                </button>
                <button
                  className={styles.actionBtn}
                  onClick={() => handleDelete(provider)}
                  disabled={isActionLoading}
                  title="Delete"
                >
                  <Icons.Trash />
                </button>
                <div className={styles.menuWrapper}>
                  <button
                    className={styles.actionBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === provider.id ? null : provider.id);
                    }}
                    disabled={isActionLoading}
                    title="More Options"
                  >
                    <Icons.Dots />
                  </button>
                  {openMenuId === provider.id && (
                    <div className={styles.dropdown} onClick={(e) => e.stopPropagation()}>
                      <button
                        className={styles.dropdownItem}
                        onClick={() => {
                          handleToggleStatus(provider);
                          setOpenMenuId(null);
                        }}
                      >
                        {provider.isActive ? (
                          <>
                            <Icons.Ban /> Suspend
                          </>
                        ) : (
                          <>
                            <Icons.Check /> Activate
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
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
