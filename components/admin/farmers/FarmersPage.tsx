// src/components/admin/farmers/FarmersPage.tsx
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Pagination from "@/components/global/Pagination";
import styles from "./FarmersPage.module.css";

const Icons = {
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Dots: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  Ban: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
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

// Types
type Farmer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  totalCrops: number;
  isVerified: boolean;
  isActive: boolean;
  joinedDate: string;
};

// Mock Data
const MOCK_FARMERS: Farmer[] = [
  { id: "1", name: "Ramesh Kumar", email: "ramesh@example.com", phone: "0300 1234567", location: "Chak 45, Punjab", avatar: "https://i.pravatar.cc/150?img=11", totalCrops: 5, isVerified: true, isActive: true, joinedDate: "12 Jan 2024" },
  { id: "2", name: "Gurpreet Singh", email: "gurpreet@example.com", phone: "0301 1122334", location: "Village Khera", avatar: "https://i.pravatar.cc/150?img=13", totalCrops: 3, isVerified: false, isActive: true, joinedDate: "20 Jan 2024" },
  { id: "3", name: "Suresh Patel", email: "suresh@example.com", phone: "0303 9988776", location: "Model Town", avatar: "https://i.pravatar.cc/150?img=15", totalCrops: 2, isVerified: true, isActive: false, joinedDate: "01 Feb 2024" },
  { id: "4", name: "Ahmed Raza", email: "ahmed@example.com", phone: "0305 1122334", location: "Bhakkar Road", avatar: "https://i.pravatar.cc/150?img=17", totalCrops: 7, isVerified: true, isActive: true, joinedDate: "10 Feb 2024" },
  { id: "5", name: "Bilal Khan", email: "bilal@example.com", phone: "0304 4455667", location: "Chak 12", avatar: "https://i.pravatar.cc/150?img=16", totalCrops: 1, isVerified: false, isActive: false, joinedDate: "05 Feb 2024" },
  { id: "6", name: "Zain Ali", email: "zain@example.com", phone: "0306 2233445", location: "Lahore", avatar: "https://i.pravatar.cc/150?img=18", totalCrops: 4, isVerified: true, isActive: true, joinedDate: "15 Feb 2024" },
];

const ITEMS_PER_PAGE = 5;

export default function FarmersPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"active" | "suspended">("active");
  const [currentPage, setCurrentPage] = useState(1);
  const [farmersList, setFarmersList] = useState<Farmer[]>(MOCK_FARMERS);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Filter
  const filteredFarmers = useMemo(() => {
    return farmersList.filter((f) => {
      const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTab = activeTab === "active" ? f.isActive : !f.isActive;
      return matchSearch && matchTab;
    });
  }, [farmersList, searchQuery, activeTab]);

  // Counts
  const activeCount = farmersList.filter(f => f.isActive).length;
  const suspendedCount = farmersList.filter(f => !f.isActive).length;

  // Pagination
  const totalPages = Math.ceil(filteredFarmers.length / ITEMS_PER_PAGE);
  const paginatedFarmers = filteredFarmers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handlers
  const handleTabChange = (tab: "active" | "suspended") => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleToggleStatus = (farmer: Farmer) => {
    setFarmersList(prev => prev.map(f => 
      f.id === farmer.id ? { ...f, isActive: !f.isActive } : f
    ));
    setOpenMenuId(null);
  };

  const handleDelete = (farmer: Farmer) => {
    if (window.confirm(`Are you sure you want to delete ${farmer.name}?`)) {
      setFarmersList(prev => prev.filter(f => f.id !== farmer.id));
    }
    setOpenMenuId(null);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h2>Farmers Management</h2>
          <p>Manage all farmers, their crops, listings, and activities.</p>
        </div>
      </div>

      {/* Search */}
      <div className={styles.searchBox}>
        <Icons.Search />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
        />
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === "active" ? styles.tabActive : ""}`}
          onClick={() => handleTabChange("active")}
        >
          Active <span className={styles.count}>{activeCount}</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "suspended" ? styles.tabActive : ""}`}
          onClick={() => handleTabChange("suspended")}
        >
          Suspended <span className={styles.count}>{suspendedCount}</span>
        </button>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Farmer</th>
              <th className={styles.hideMobile}>Location</th>
              <th>Crops</th>
              <th className={styles.hideMobile}>Joined</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedFarmers.length > 0 ? (
              paginatedFarmers.map((farmer) => (
                <tr key={farmer.id}>
                  <td>
                    <div className={styles.userCell}>
                      <img src={farmer.avatar} alt={farmer.name} className={styles.avatar} />
                      <div className={styles.userInfo}>
                        <div className={styles.nameRow}>
                          <span className={styles.name}>{farmer.name}</span>
                          {farmer.isVerified && (
                            <span className={styles.verifiedIcon} title="Verified">✓</span>
                          )}
                        </div>
                        <span className={styles.email}>{farmer.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className={styles.hideMobile}>{farmer.location}</td>
                  <td>
                    <span className={styles.cropsBadge}>{farmer.totalCrops} crops</span>
                  </td>
                  <td className={styles.hideMobile}>{farmer.joinedDate}</td>
                  <td>
                    <div className={styles.actionsCell}>
                      {/* View Button */}
                      <button 
                        className={styles.menuBtn}
                        onClick={() => router.push(`/farmers/${farmer.id}`)}
                        title="View Detail"
                      >
                        <Icons.Eye />
                      </button>

                      {/* Delete Button */}
                      <button 
                        className={`${styles.menuBtn} ${styles.deleteBtn}`}
                        onClick={() => handleDelete(farmer)}
                        title="Delete"
                      >
                        <Icons.Trash />
                      </button>

                      {/* 3 Dots Menu */}
                      <div className={styles.menuWrapper}>
                        <button 
                          className={styles.menuBtn}
                          onClick={() => setOpenMenuId(openMenuId === farmer.id ? null : farmer.id)}
                        >
                          <Icons.Dots />
                        </button>
                        {openMenuId === farmer.id && (
                          <div className={styles.dropdown}>
                            <button 
                              className={`${styles.dropdownItem} ${farmer.isActive ? styles.dropdownItemDanger : ""}`}
                              onClick={() => handleToggleStatus(farmer)}
                            >
                              {farmer.isActive ? <><Icons.Ban /> Suspend</> : <><Icons.Check /> Activate</>}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className={styles.emptyState}>No farmers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredFarmers.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

