// src/components/admin/farmers/FarmerProfileCard.tsx
"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AppImage from "@/components/ui/AppImage";
import { useToast } from "@/context/ToastContext";
import { userService } from "@/services/user.service";
import type { FarmerProfileResponse } from "@/types/farmer-detail";
import styles from "./FarmerProfileCard.module.css";

type Props = {
  farmer: FarmerProfileResponse["data"]["farmer"];
};

export default function FarmerProfileCard({ farmer }: Props) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleStatus = async () => {
    const isActive = farmer.isActive;
    const confirmMsg = isActive
      ? `Suspend ${farmer.name}? They will not be able to login until reactivated.`
      : `Activate ${farmer.name}? They will be able to login again.`;

    if (!window.confirm(confirmMsg)) return;

    setIsToggling(true);
    try {
      const res = await userService.toggleUserStatus(String(farmer.id));
      showToast(res.message || "Status updated successfully.", "success");

      // Refetch profile + all farmer detail tabs + users list
      queryClient.invalidateQueries({ queryKey: ["farmer-profile", String(farmer.id)] });
      queryClient.invalidateQueries({ queryKey: ["farmers"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    } catch (err: any) {
      showToast(err?.response?.data?.message || "Failed to update status.", "error");
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className={styles.card}>
      <AppImage
        src={farmer.avatar}
        alt={farmer.name}
        className={styles.avatar}
        fallbackText={farmer.name.charAt(0).toUpperCase()}
      />

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h2 className={styles.name}>{farmer.name}</h2>
          <span
            className={`${styles.statusBadge} ${
              farmer.isActive ? styles.statusActive : styles.statusSuspended
            }`}
          >
            {farmer.isActive ? "Active" : "Suspended"}
          </span>
        </div>

        <p className={styles.email}>{farmer.email}</p>

        <div className={styles.metaRow}>
          <span>
            <strong>Phone:</strong> {farmer.phone || "-"}
          </span>
          <span>
            <strong>Joined:</strong> {farmer.joinedDate}
          </span>
        </div>
      </div>

      {/* Toggle button */}
      <button
        type="button"
        className={`${styles.toggleBtn} ${
          farmer.isActive ? styles.toggleBtnDanger : styles.toggleBtnSuccess
        }`}
        onClick={handleToggleStatus}
        disabled={isToggling}
        title={farmer.isActive ? "Suspend this farmer" : "Activate this farmer"}
      >
        {isToggling
          ? "Updating..."
          : farmer.isActive
          ? "Suspend"
          : "Activate"}
      </button>
    </div>
  );
}
