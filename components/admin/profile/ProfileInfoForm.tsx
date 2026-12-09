// src/components/admin/profile/ProfileInfoForm.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { api } from "@/lib/api";
import AppImage from "@/components/ui/AppImage";
import styles from "./ProfileInfoForm.module.css";

export default function ProfileInfoForm() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFirstName(user.first_name || "");
      setLastName(user.last_name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  const getInitials = () => {
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase() || "A";
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Backend limit 2MB hai
    if (file.size > 2 * 1024 * 1024) {
      showToast("Image size must be less than 2MB.", "error");
      e.target.value = ""; // File input reset karein
      return;
    }

    setImageFile(file);
    
    // Fast local preview
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !email.trim()) {
      showToast("First Name and Email are required.", "error");
      return;
    }

    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("_method", "PUT");

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await api.post("/user", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      updateUser(res.data.user);
      
      if (res.data.user?.image) {
        setImagePreview(null);
      }
      
      setImageFile(null);
      showToast("Profile info updated successfully!", "success");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      showToast(err.response?.data?.message || "Failed to update profile.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Basic Information</h2>
        <p className={styles.cardSubtitle}>Update your account's basic information and profile picture.</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        
        <div className={styles.imageUploadSection}>
          <div className={styles.avatarPreviewWrapper}>
            <AppImage
              src={imagePreview || user?.image}
              alt="Profile"
              className={styles.avatarPreview}
              fallbackText={getInitials()}
            />

            <button 
              type="button" 
              className={styles.editAvatarBtn}
              onClick={() => fileInputRef.current?.click()}
            >
              ✎
            </button>
          </div>
          
          <div className={styles.imageUploadInfo}>
            <p className={styles.uploadTitle}>Profile Picture</p>
            <p className={styles.uploadSubtitle}>Allowed: JPG, PNG, WEBP, JFIF (Max 2MB)</p>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className={styles.hiddenInput}
            />
            <button 
              type="button" 
              className={styles.uploadBtn}
              onClick={() => fileInputRef.current?.click()}
            >
              Choose Image
            </button>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>First Name *</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={styles.input}
              placeholder="Enter first name"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={styles.input}
              placeholder="Enter last name"
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="Enter email address"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={styles.input}
              placeholder="Enter phone number"
            />
          </div>
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.saveBtn} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}