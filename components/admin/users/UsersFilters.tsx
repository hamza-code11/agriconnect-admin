import { useState, useEffect } from "react";
import { type UserRoleFilter } from "@/types/user";
import { useDebounce } from "@/hooks/useDebounce";
import styles from "./UsersFilters.module.css";

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

type Props = {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  
  // Status Tabs (Pending, Approved, Rejected)
  activeTab: "pending" | "approved" | "rejected";
  onTabChange: (tab: "pending" | "approved" | "rejected") => void;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;

  // Availability Tabs (Active, Suspended)
  availabilityTab: "active" | "suspended" | "all";
  onAvailabilityChange: (tab: "active" | "suspended" | "all") => void;
  activeCount: number;
  suspendedCount: number;

  roleFilter: UserRoleFilter;
  onRoleFilterChange: (role: UserRoleFilter) => void;
};

export default function UsersFilters({ 
  searchQuery, 
  onSearchChange, 
  activeTab, 
  onTabChange,
  pendingCount,
  approvedCount,
  rejectedCount,
  availabilityTab,
  onAvailabilityChange,
  activeCount,
  suspendedCount,
  roleFilter,
  onRoleFilterChange,
}: Props) {
  
  const [inputValue, setInputValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(inputValue, 500);

  useEffect(() => {
    onSearchChange(debouncedSearch);
  }, [debouncedSearch, onSearchChange]);

  const ROLES: UserRoleFilter[] = ["All", "Farmer", "Buyer", "Labour", "Machinery"];

  return (
    <div className={styles.wrapper}>
      <div className={styles.searchBox}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>

      {/* Main Filters Row */}
      <div className={styles.filterRow}>
        
        {/* Left Side: Status Tabs (Pending, Approved, Rejected) */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === "pending" ? styles.tabActive : ""}`}
            onClick={() => onTabChange("pending")}
          >
            Pending <span className={styles.count}>{pendingCount}</span>
          </button>
          <button
            className={`${styles.tab} ${activeTab === "approved" ? styles.tabActive : ""}`}
            onClick={() => onTabChange("approved")}
          >
            Approved <span className={styles.count}>{approvedCount}</span>
          </button>
          <button
            className={`${styles.tab} ${activeTab === "rejected" ? styles.tabActive : ""}`}
            onClick={() => onTabChange("rejected")}
          >
            Rejected <span className={styles.count}>{rejectedCount}</span>
          </button>
        </div>

        {/* Right Side: Availability (Active, Suspended) + Roles */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          
          {/* Availability Filter */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>STATUS:</span>
            <button
              className={`${styles.roleChip} ${availabilityTab === "all" ? styles.roleChipActive : ""}`}
              onClick={() => onAvailabilityChange("all")}
            >
              All
            </button>
            <button
              className={`${styles.roleChip} ${availabilityTab === "active" ? styles.roleChipActive : ""}`}
              onClick={() => onAvailabilityChange("active")}
            >
              Active ({activeCount})
            </button>
            <button
              className={`${styles.roleChip} ${availabilityTab === "suspended" ? styles.roleChipActive : ""}`}
              onClick={() => onAvailabilityChange("suspended")}
            >
              Suspended ({suspendedCount})
            </button>
          </div>

          {/* Divider */}
          <div style={{ width: "1px", height: "20px", backgroundColor: "var(--border-color)" }} />

          {/* Role Filter */}
          <div className={styles.rolesContainer}>
            {ROLES.map((role) => (
              <button
                key={role}
                className={`${styles.roleChip} ${roleFilter === role ? styles.roleChipActive : ""}`}
                onClick={() => onRoleFilterChange(role)}
              >
                {role}
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
