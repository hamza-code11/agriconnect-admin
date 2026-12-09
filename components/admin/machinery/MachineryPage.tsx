// src/components/admin/machinery/MachineryPage.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./MachineryPage.module.css";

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
const MACHINERY = [
  {
    id: "1",
    name: "John Deere 5050D",
    type: "Tractor",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1f?q=80&w=200&auto=format&fit=crop",
    owner: "Ramesh Kumar",
    location: "Chak 45, Punjab",
    pricePerDay: "8,000",
    status: "Available",
  },
  {
    id: "2",
    name: "Kubota DC-70",
    type: "Harvester",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=200&auto=format&fit=crop",
    owner: "Gurpreet Singh",
    location: "Village Khera",
    pricePerDay: "15,000",
    status: "Rented",
  },
  {
    id: "3",
    name: "Massey Ferguson 240",
    type: "Tractor",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1f?q=80&w=200&auto=format&fit=crop",
    owner: "Ahmed Raza",
    location: "Bhakkar Road",
    pricePerDay: "6,500",
    status: "Available",
  },
  {
    id: "4",
    name: "Rotavator",
    type: "Implement",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1f?q=80&w=200&auto=format&fit=crop",
    owner: "Zain Ali",
    location: "Lahore",
    pricePerDay: "3,000",
    status: "Maintenance",
  },
];

export default function MachineryPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"Available" | "Rented" | "Maintenance">("Available");

  const filteredMachinery = MACHINERY.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || 
                          m.owner.toLowerCase().includes(search.toLowerCase());
    const matchesTab = m.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Machinery Management</h1>
        <p className={styles.subtitle}>Manage all registered machines, owners, and rentals.</p>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by machine name or owner.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {["Available", "Rented", "Maintenance"].map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ""}`}
            onClick={() => setActiveTab(tab as any)}
          >
            {tab} <span className={styles.badge}>{MACHINERY.filter(m => m.status === tab).length}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>MACHINE</div>
          <div>OWNER</div>
          <div>LOCATION</div>
          <div>RENT (PER DAY)</div>
          <div>STATUS</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {filteredMachinery.length === 0 ? (
          <div className={styles.emptyState}>No machinery found.</div>
        ) : (
          filteredMachinery.map((m) => (
            <div key={m.id} className={styles.tableRow}>
              {/* Machine Info */}
              <div className={styles.machineCell}>
                <img src={m.image} alt={m.name} className={styles.machineImg} />
                <div className={styles.machineInfo}>
                  <div className={styles.machineName}>{m.name}</div>
                  <div className={styles.machineType}>{m.type}</div>
                </div>
              </div>

              {/* Owner */}
              <div className={styles.ownerCell}>{m.owner}</div>

              {/* Location */}
              <div className={styles.locationCell}>{m.location}</div>

              {/* Price */}
              <div className={styles.priceCell}>PKR {m.pricePerDay}</div>

              {/* Status */}
              <div>
                <span className={`${styles.statusBadge} ${m.status === "Available" ? styles.statusAvailable : m.status === "Rented" ? styles.statusRented : styles.statusMaintenance}`}>
                  {m.status}
                </span>
              </div>

              {/* Actions */}
              <div className={styles.actionsCell}>
                <button className={styles.actionBtn} onClick={() => router.push(`/machinery/${m.id}`)} title="View Details">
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
          Showing 1 to {filteredMachinery.length} of {filteredMachinery.length} machines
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
