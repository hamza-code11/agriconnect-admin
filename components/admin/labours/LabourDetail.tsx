// src/components/admin/labours/LabourDetail.tsx
"use client";

import { useRouter, useParams } from "next/navigation";
import LabourProfileCard from "./LabourProfileCard";
import LabourApplicationsTab from "./LabourApplicationsTab";
import { useLabourProfile } from "@/hooks/useLabourDetail";
import styles from "./LabourDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function LabourDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";

  const { profile, isLoading, error } = useLabourProfile(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/labours")}>
          <BackIcon /> Back to Labours
        </button>
        <div className={styles.loadingMsg}>Loading labour details...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/labours")}>
          <BackIcon /> Back to Labours
        </button>
        <div className={styles.errorMsg}>Failed to load labour details.</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/labours")}>
        <BackIcon /> Back to Labours
      </button>

      <LabourProfileCard labour={profile.labour} profile={profile.profile} />

      <div className={styles.tabContent}>
        <LabourApplicationsTab labourId={id} />
      </div>
    </div>
  );
}
