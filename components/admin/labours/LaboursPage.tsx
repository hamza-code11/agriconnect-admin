// src/components/admin/labours/LaboursPage.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./LaboursPage.module.css";

// Icons
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const MoreIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle>
  </svg>
);

// Dummy Data
const LABOURS = [
  {
    id: "1",
    name: "Muhammad Iqbal",
    email: "iqbal@example.com",
    avatar: "https://i.pravatar.cc/150?img=33",
    location: "Multan, Punjab",
    totalJobs: 14,
    rating: 4.7,
    joinedDate: "20 Feb 2024",
    status: "Active",
  },
  {
    id: "2",
    name: "Abdul Rehman",
    email: "abdul@example.com",
    avatar: "https://i.pravatar.cc/150?img=34",
    location: "Khanewal",
    totalJobs: 8,
    rating: 4.2,
    joinedDate: "15 Jan 2024",
    status: "Active",
  },
  {
    id: "3",
    name: "Ali Hassan",
    email: "ali@example.com",
    avatar: "https://i.pravatar.cc/150?img=35",
    location: "Lahore",
    totalJobs: 22,
    rating: 4.9,
    joinedDate: "10 Mar 2024",
    status: "Active",
  },
  {
    id: "4",
    name: "Bilal Ahmed",
    email: "bilal@example.com",
    avatar: "https://i.pravatar.cc/150?img=36",
    location: "Faisalabad",
    totalJobs: 0,
    rating: 0,
    joinedDate: "05 Dec 2023",
    status: "Suspended",
  },
];

export default function LaboursPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"Active" | "Suspended">("Active");

  // Filtering logic
  const filteredLabours = LABOURS.filter((labour) => {
    const matchesSearch = labour.name.toLowerCase().includes(search.toLowerCase()) || 
                          labour.email.toLowerCase().includes(search.toLowerCase());
    const matchesTab = labour.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Labours Management</h1>
        <p className={styles.subtitle}>Manage all registered labours, their jobs, and activities.</p>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by name or email.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === "Active" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("Active")}
        >
          Active <span className={styles.badge}>{LABOURS.filter(l => l.status === "Active").length}</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "Suspended" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("Suspended")}
        >
          Suspended <span className={styles.badge}>{LABOURS.filter(l => l.status === "Suspended").length}</span>
        </button>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>LABOUR</div>
          <div>LOCATION</div>
          <div>JOBS & RATING</div>
          <div>JOINED</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {filteredLabours.length === 0 ? (
          <div className={styles.emptyState}>No labours found.</div>
        ) : (
          filteredLabours.map((labour) => (
            <div key={labour.id} className={styles.tableRow}>
              {/* Labour Info */}
              <div className={styles.labourCell}>
                <img src={labour.avatar} alt={labour.name} className={styles.avatar} />
                <div className={styles.labourInfo}>
                  <div className={styles.labourName}>
                    {labour.name}
                  </div>
                  <div className={styles.labourEmail}>{labour.email}</div>
                </div>
              </div>

              {/* Location */}
              <div className={styles.locationCell}>{labour.location}</div>

              {/* Jobs & Rating */}
              <div className={styles.jobsCell}>
                <span className={styles.jobsBadge}>{labour.totalJobs} jobs</span>
                {labour.rating > 0 && <span className={styles.ratingText}>⭐ {labour.rating}</span>}
              </div>

              {/* Joined */}
              <div className={styles.joinedCell}>{labour.joinedDate}</div>

              {/* Actions */}
              <div className={styles.actionsCell}>
                <button className={styles.actionBtn} onClick={() => router.push(`/labours/${labour.id}`)} title="View Details">
                  <EyeIcon />
                </button>
                <button className={styles.actionBtn} title="Delete">
                  <TrashIcon />
                </button>
                <button className={styles.actionBtn} title="More Options">
                  <MoreIcon />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      <div className={styles.pagination}>
        <span className={styles.paginationText}>
          Showing 1 to {filteredLabours.length} of {filteredLabours.length} labours
        </span>
        <div className={styles.paginationBtns}>
          <button className={styles.pageBtn} disabled>Prev</button>
          <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
          <button className={styles.pageBtn} disabled>Next</button>
        </div>
      </div>
    </div>
  );
}

