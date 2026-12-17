// src/components/admin/crops/CropModal.tsx
"use client";

import { useState, useEffect } from "react";
import styles from "./CropModal.module.css";

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

type Crop = { id: string; name: string; };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (crop: Crop) => void;
  initialData?: Crop | null;
  isLoading?: boolean;
};


export default function CropModal({ isOpen, onClose, onSave, initialData, isLoading }: Props) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
    } else {
      setName("");
    }
    setError("");
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Crop name is required");
      return;
    }
    onSave({ id: initialData?.id || "", name: name.trim() });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{initialData ? "Edit Crop" : "Add New Crop"}</h2>
          <button className={styles.closeBtn} onClick={onClose}><CloseIcon /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Crop Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Wheat, Cotton, Rice"
              className={styles.input}
            />
            {error && <span className={styles.error}>{error}</span>}
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn} disabled={isLoading}>
              {isLoading ? "Saving..." : initialData ? "Save Changes" : "Add Crop"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
