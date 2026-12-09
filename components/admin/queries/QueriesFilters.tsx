// src/components/admin/queries/QueriesFilters.tsx
"use client";

import styles from "./QueriesFilters.module.css";

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

type QueryStatus = "All" | "Pending" | "Resolved";
type UserRoleFilter = "All" | "Farmer" | "Buyer" | "Labour" | "Machinery";

type Props = {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  statusFilter: QueryStatus;
  onStatusChange: (s: QueryStatus) => void;
  roleFilter: UserRoleFilter;
  onRoleChange: (r: UserRoleFilter) => void;
};

export default function QueriesFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  roleFilter,
  onRoleChange,
}: Props) {
  const STATUSES: QueryStatus[] = ["All", "Pending", "Resolved"];
  const ROLES: UserRoleFilter[] = ["All", "Farmer", "Buyer", "Labour", "Machinery"];

  return (
    <div className={styles.wrapper}>
      {/* Search */}
      <div className={styles.searchBox}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by subject or user name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        {/* Status Tabs */}
        <div className={styles.tabs}>
          {STATUSES.map((status) => (
            <button
              key={status}
              className={`${styles.tab} ${statusFilter === status ? styles.tabActive : ""}`}
              onClick={() => onStatusChange(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Role Chips */}
        <div className={styles.rolesContainer}>
          {ROLES.map((role) => (
            <button
              key={role}
              className={`${styles.roleChip} ${roleFilter === role ? styles.roleChipActive : ""}`}
              onClick={() => onRoleChange(role)}
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
