// src/components/admin/machinery/MachineryDetail.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import MachineryProfileCard from "./MachineryProfileCard";
import MachineryTabs, { type MachineryTabKey } from "./MachineryTabs";
import MachineryListingsTab from "./MachineryListingsTab";
import MachineryBookingsTab from "./MachineryBookingsTab";
import { useMachineryProviderProfile } from "@/hooks/useMachineryDetail";
import styles from "./MachineryDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function MachineryDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";
  const [activeTab, setActiveTab] = useState<MachineryTabKey>("machinery");

  const { profile, isLoading, error } = useMachineryProviderProfile(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/machinery")}>
          <BackIcon /> Back to Machinery
        </button>
        <div className={styles.loadingMsg}>Loading provider details...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/machinery")}>
          <BackIcon /> Back to Machinery
        </button>
        <div className={styles.errorMsg}>Failed to load provider details.</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/machinery")}>
        <BackIcon /> Back to Machinery
      </button>

      <MachineryProfileCard provider={profile.provider} />

      <MachineryTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={{
          machinery: profile.counts.total_machinery,
          bookings: profile.counts.total_bookings,
        }}
      />

      <div className={styles.tabContent}>
        {activeTab === "machinery" && <MachineryListingsTab providerId={id} />}
        {activeTab === "bookings" && <MachineryBookingsTab providerId={id} />}
      </div>
    </div>
  );
}