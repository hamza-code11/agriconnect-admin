// src/components/admin/machinery/MachineryProfileCard.tsx
"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AppImage from "@/components/ui/AppImage";
import { useToast } from "@/context/ToastContext";
import { userService } from "@/services/user.service";
import type { ProviderBasic } from "@/types/machinery-detail";
import styles from "./MachineryProfileCard.module.css";

type Props = { provider: ProviderBasic };

export default function MachineryProfileCard({ provider }: Props) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleStatus = async () => {
    const confirmMsg = provider.isActive
      ? `Suspend ${provider.name}? They will not be able to login until reactivated.`
      : `Activate ${provider.name}? They will be able to login again.`;
    if (!window.confirm(confirmMsg)) return;

    setIsToggling(true);
    try {
      const res = await userService.toggleUserStatus(String(provider.id));
      showToast(res.message || "Status updated successfully.", "success");
      queryClient.invalidateQueries({ queryKey: ["machinery-provider-profile", String(provider.id)] });
      queryClient.invalidateQueries({ queryKey: ["machinery-providers"] });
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
        src={provider.avatar}
        alt={provider.name}
        className={styles.avatar}
        fallbackText={provider.name.charAt(0).toUpperCase()}
      />
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h2 className={styles.name}>{provider.name}</h2>
          <span
            className={`${styles.statusBadge} ${
              provider.isActive ? styles.statusActive : styles.statusSuspended
            }`}
          >
            {provider.isActive ? "Active" : "Suspended"}
          </span>
        </div>
        <p className={styles.email}>{provider.email}</p>
        <div className={styles.metaRow}>
          <span><strong>Phone:</strong> {provider.phone || "-"}</span>
          <span><strong>Joined:</strong> {provider.joinedDate}</span>
        </div>
      </div>
      <button
        type="button"
        className={`${styles.toggleBtn} ${
          provider.isActive ? styles.toggleBtnDanger : styles.toggleBtnSuccess
        }`}
        onClick={handleToggleStatus}
        disabled={isToggling}
      >
        {isToggling ? "Updating..." : provider.isActive ? "Suspend" : "Activate"}
      </button>
    </div>
  );
}
