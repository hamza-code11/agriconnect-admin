// src/components/admin/crops/CropsPage.tsx
"use client";

import { useState } from "react";
import CropModal from "./CropModal";
import styles from "./CropsPage.module.css";

// Icons
const PlusIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const EditIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);
const TrashIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>);
const SearchIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);

type Crop = { id: string; name: string; };

const INITIAL_CROPS: Crop[] = [
  { id: "1", name: "Wheat" },
  { id: "2", name: "Cotton" },
  { id: "3", name: "Rice" },
  { id: "4", name: "Sugarcane" },
  { id: "5", name: "Maize" },
  { id: "6", name: "Mango" },
];

export default function CropsPage() {
  const [crops, setCrops] = useState<Crop[]>(INITIAL_CROPS);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Filter
  const filteredCrops = crops.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Actions
  const handleOpenAdd = () => {
    setEditingCrop(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (crop: Crop) => {
    setEditingCrop(crop);
    setIsModalOpen(true);
  };

  const handleSave = (savedCrop: Crop) => {
    if (savedCrop.id) {
      // Edit
      setCrops(crops.map(c => c.id === savedCrop.id ? savedCrop : c));
    } else {
      // Add
      const newCrop = { ...savedCrop, id: Date.now().toString() };
      setCrops([newCrop, ...crops]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setCrops(crops.filter(c => c.id !== id));
    setDeleteConfirmId(null);
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>Crops Management</h1>
          <p className={styles.subtitle}>Add, edit, or remove crop names available in the system.</p>
        </div>
        <button className={styles.addBtn} onClick={handleOpenAdd}>
          <PlusIcon /> Add New Crop
        </button>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search by crop name.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>CROP NAME</div>
          <div className={styles.textRight}>ACTIONS</div>
        </div>

        {filteredCrops.length === 0 ? (
          <div className={styles.emptyState}>No crops found matching your search.</div>
        ) : (
          filteredCrops.map((crop) => (
            <div key={crop.id} className={styles.tableRow}>
              {/* Name */}
              <div className={styles.cropCell}>
                <span className={styles.cropName}>{crop.name}</span>
              </div>

              {/* Actions */}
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

      {/* Modal */}
      <CropModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingCrop}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className={styles.overlay} onClick={() => setDeleteConfirmId(null)}>
          <div className={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.confirmTitle}>Delete Crop?</h3>
            <p className={styles.confirmText}>Are you sure you want to delete this crop? This action cannot be undone.</p>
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
