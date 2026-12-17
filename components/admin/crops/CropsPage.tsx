// src/components/admin/crops/CropsPage.tsx
"use client";

import { useState, useEffect } from "react";
import { useCrops } from "@/hooks/useCropsname";
import CropModal from "./CropModal";
import Pagination from "@/components/global/Pagination";
import { useDebounce } from "@/hooks/useDebounce";
import styles from "./CropsPage.module.css";
import type { Cropname } from "@/types/cropname";

// Icons
const PlusIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const EditIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);
const TrashIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>);
const SearchIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);

export default function CropsPage() {
  const { 
    crops, 
    isLoading, 
    isActionLoading, 
    totalPages,
    totalItems,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    addCrop, 
    updateCrop, 
    deleteCrop 
  } = useCrops();
  
  const [searchInput, setSearchInput] = useState(searchQuery);
  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(() => {
    updateSearch(debouncedSearch);
  }, [debouncedSearch, updateSearch]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Cropname | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingCrop(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (crop: Cropname) => {
    setEditingCrop(crop);
    setIsModalOpen(true);
  };

  const handleSave = (savedCrop: Cropname) => {
    if (savedCrop.id) {
      updateCrop(savedCrop.id, savedCrop.name);
    } else {
      addCrop(savedCrop.name);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteCrop(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>Crops Management</h1>
          <p className={styles.subtitle}>Add, edit, or remove crop names available in the system.</p>
        </div>
        <button className={styles.addBtn} onClick={handleOpenAdd}>
          <PlusIcon /> Add New Crop
        </button>
      </div>

      <div className={styles.searchWrapper}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by crop name.."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>CROP NAME</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {isLoading ? (
          <div className={styles.emptyState}>Loading crops...</div>
        ) : crops.length === 0 ? (
          <div className={styles.emptyState}>No crops found.</div>
        ) : (
          crops.map((crop) => (
            <div key={crop.id} className={styles.tableRow}>
              <div className={styles.cropCell}>
                <span className={styles.cropName}>{crop.name}</span>
              </div>

              <div className={styles.actionsCell}>
                <button className={styles.actionBtn} onClick={() => handleOpenEdit(crop)} title="Edit">
                  <EditIcon />
                </button>
                <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => setDeleteConfirmId(crop.id)} title="Delete">
                  <TrashIcon />
                </button>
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
          itemsPerPage={10}
          onPageChange={setCurrentPage}
        />
      )}

      <CropModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingCrop}
        isLoading={isActionLoading}
      />

      {deleteConfirmId && (
        <div className={styles.overlay} onClick={() => setDeleteConfirmId(null)}>
          <div className={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.confirmTitle}>Delete Crop?</h3>
            <p className={styles.confirmText}>Are you sure you want to delete this crop?</p>
            <div className={styles.confirmActions}>
              <button className={styles.cancelBtn} onClick={() => setDeleteConfirmId(null)}>Cancel</button>
              <button className={styles.confirmDeleteBtn} onClick={() => handleDelete(deleteConfirmId)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
