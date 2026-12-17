// src/components/admin/labours/LabourProfileCard.tsx
"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AppImage from "@/components/ui/AppImage";
import { useToast } from "@/context/ToastContext";
import { userService } from "@/services/user.service";
import type { LabourBasic, LabourProfileInfo } from "@/types/labour-detail";
import styles from "./LabourProfileCard.module.css";

type Props = {
  labour: LabourBasic;
  profile: LabourProfileInfo | null;
};

export default function LabourProfileCard({ labour, profile }: Props) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleStatus = async () => {
    const confirmMsg = labour.isActive
      ? `Suspend ${labour.name}? They will not be able to login until reactivated.`
      : `Activate ${labour.name}? They will be able to login again.`;
    if (!window.confirm(confirmMsg)) return;

    setIsToggling(true);
    try {
      const res = await userService.toggleUserStatus(String(labour.id));
      showToast(res.message || "Status updated successfully.", "success");
      queryClient.invalidateQueries({ queryKey: ["labour-profile", String(labour.id)] });
      queryClient.invalidateQueries({ queryKey: ["labours"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    } catch (err: any) {
      showToast(err?.response?.data?.message || "Failed to update status.", "error");
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* Header Card */}
      <div className={styles.card}>
        <AppImage
          src={labour.avatar}
          alt={labour.name}
          className={styles.avatar}
          fallbackText={labour.name.charAt(0).toUpperCase()}
        />
        <div className={styles.info}>
          <div className={styles.nameRow}>
            <h2 className={styles.name}>{labour.name}</h2>
            <span
              className={`${styles.statusBadge} ${
                labour.isActive ? styles.statusActive : styles.statusSuspended
              }`}
            >
              {labour.isActive ? "Active" : "Suspended"}
            </span>
          </div>
          <p className={styles.email}>{labour.email}</p>
          <div className={styles.metaRow}>
            <span><strong>Phone:</strong> {labour.phone || "-"}</span>
            <span><strong>Joined:</strong> {labour.joinedDate}</span>
          </div>
        </div>
        <button
          type="button"
          className={`${styles.toggleBtn} ${
            labour.isActive ? styles.toggleBtnDanger : styles.toggleBtnSuccess
          }`}
          onClick={handleToggleStatus}
          disabled={isToggling}
        >
          {isToggling ? "Updating..." : labour.isActive ? "Suspend" : "Activate"}
        </button>
      </div>

      {/* Profile section — skills, about, etc */}
      {profile && (
        <div className={styles.profileSection}>
          <div className={styles.profileTitle}>Labour Profile</div>
          <div className={styles.profileGrid}>
            {profile.skills.length > 0 && (
              <div className={styles.profileItem}>
                <span className={styles.profileLabel}>Skills</span>
                <div className={styles.skillsRow}>
                  {profile.skills.map((s) => (
                    <span key={s} className={styles.skillChip}>{s}</span>
                  ))}
                </div>
              </div>
            )}
            {profile.location && (
              <div className={styles.profileItem}>
                <span className={styles.profileLabel}>Location</span>
                <span className={styles.profileValue}>{profile.location}</span>
              </div>
            )}
            {profile.work_start_time && profile.work_end_time && (
              <div className={styles.profileItem}>
                <span className={styles.profileLabel}>Working Hours</span>
                <span className={styles.profileValue}>
                  {profile.work_start_time} - {profile.work_end_time}
                </span>
              </div>
            )}
            {profile.price_amount && (
              <div className={styles.profileItem}>
                <span className={styles.profileLabel}>Expected Rate</span>
                <span className={styles.profileValue}>
                  PKR {Number(profile.price_amount).toLocaleString()} /{" "}
                  {profile.price_type === "per_day" ? "day" : "hour"}
                </span>
              </div>
            )}
          </div>
          {profile.about && (
            <div className={styles.profileAbout}>
              <span className={styles.profileLabel}>About</span>
              <p className={styles.aboutText}>{profile.about}</p>
            </div>
          )}
        </div>
      )}

      {!profile && (
        <div className={styles.noProfile}>
          This labour has not set up a profile yet.
        </div>
      )}
    </div>
  );
}
