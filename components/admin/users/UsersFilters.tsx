// src/components/admin/users/UsersFilters.tsx
"use client";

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
  activeTab: "active" | "suspended";
  onTabChange: (tab: "active" | "suspended") => void;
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
  activeCount,
  suspendedCount,
  roleFilter,
  onRoleFilterChange,
}: Props) {
  
  const [inputValue, setInputValue] = useState(searchQuery);
  
  // 500ms delay (User ke rukne ka intezar)
  const debouncedSearch = useDebounce(inputValue, 500);

  // Jab debounced value change ho, tab parent (hook) ko update karein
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
          value={inputValue} // Yahan local state use ho rahi hai
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>

      <div className={styles.filterRow}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === "active" ? styles.tabActive : ""}`}
            onClick={() => onTabChange("active")}
          >
            Active <span className={styles.count}>{activeCount}</span>
          </button>
          <button
            className={`${styles.tab} ${activeTab === "suspended" ? styles.tabActive : ""}`}
            onClick={() => onTabChange("suspended")}
          >
            Suspended <span className={styles.count}>{suspendedCount}</span>
          </button>
        </div>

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
  );
}