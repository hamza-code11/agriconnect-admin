// src/components/admin/farmers/FarmerDetail.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import FarmerProfileCard from "./FarmerProfileCard";
import FarmerTabs, { type TabKey } from "./FarmerTabs";
import FarmerCropsTab from "./FarmerCropsTab";
import FarmerSellListingsTab from "./FarmerSellListingsTab";
import FarmerLabourTab from "./FarmerLabourTab";
import FarmerMachineryTab from "./FarmerMachineryTab";
import { useFarmerProfile } from "@/hooks/useFarmerDetail";
import styles from "./FarmerDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function FarmerDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";
  const [activeTab, setActiveTab] = useState<TabKey>("crops");

  const { profile, isLoading, error } = useFarmerProfile(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/farmers")}>
          <BackIcon /> Back to Farmers
        </button>
        <div style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
          Loading farmer details...
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/farmers")}>
          <BackIcon /> Back to Farmers
        </button>
        <div style={{ padding: 40, textAlign: "center", color: "var(--danger)" }}>
          Failed to load farmer details.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/farmers")}>
        <BackIcon /> Back to Farmers
      </button>

      <FarmerProfileCard farmer={profile.farmer} />

      <FarmerTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={profile.counts}
      />

      <div className={styles.tabContent}>
        {activeTab === "crops" && <FarmerCropsTab farmerId={id} />}
        {activeTab === "listings" && <FarmerSellListingsTab farmerId={id} />}
        {activeTab === "labour" && <FarmerLabourTab farmerId={id} />}
        {activeTab === "machinery" && <FarmerMachineryTab farmerId={id} />}
      </div>
    </div>
  );
}
