// src/components/admin/buyers/BuyerProfileCard.tsx
"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AppImage from "@/components/ui/AppImage";
import { useToast } from "@/context/ToastContext";
import { userService } from "@/services/user.service";
import type { BuyerBasic } from "@/types/buyer-detail";
import styles from "./BuyerProfileCard.module.css";

type Props = { buyer: BuyerBasic };

export default function BuyerProfileCard({ buyer }: Props) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleStatus = async () => {
    const confirmMsg = buyer.isActive
      ? `Suspend ${buyer.name}? They will not be able to login until reactivated.`
      : `Activate ${buyer.name}? They will be able to login again.`;
    if (!window.confirm(confirmMsg)) return;

    setIsToggling(true);
    try {
      const res = await userService.toggleUserStatus(String(buyer.id));
      showToast(res.message || "Status updated successfully.", "success");
      queryClient.invalidateQueries({ queryKey: ["buyer-profile", String(buyer.id)] });
      queryClient.invalidateQueries({ queryKey: ["buyers"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    } catch (err: any) {
      showToast(err?.response?.data?.message || "Failed to update status.", "error");
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className={styles.card}>
      <AppImage
        src={buyer.avatar}
        alt={buyer.name}
        className={styles.avatar}
        fallbackText={buyer.name.charAt(0).toUpperCase()}
      />
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h2 className={styles.name}>{buyer.name}</h2>
          <span
            className={`${styles.statusBadge} ${
              buyer.isActive ? styles.statusActive : styles.statusSuspended
            }`}
          >
            {buyer.isActive ? "Active" : "Suspended"}
          </span>
        </div>
        <p className={styles.email}>{buyer.email}</p>
        <div className={styles.metaRow}>
          <span>
            <strong>Phone:</strong> {buyer.phone || "-"}
          </span>
          <span>
            <strong>Joined:</strong> {buyer.joinedDate}
          </span>
        </div>
      </div>
      <button
        type="button"
        className={`${styles.toggleBtn} ${
          buyer.isActive ? styles.toggleBtnDanger : styles.toggleBtnSuccess
        }`}
        onClick={handleToggleStatus}
        disabled={isToggling}
      >
        {isToggling ? "Updating..." : buyer.isActive ? "Suspend" : "Activate"}
      </button>
    </div>
  );
}
