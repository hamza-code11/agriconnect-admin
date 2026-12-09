// src/components/admin/farmers/FarmerDetail.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FarmerProfileCard from "./FarmerProfileCard";
import FarmerTabs, { type TabKey } from "./FarmerTabs";
import FarmerCropsTab from "./FarmerCropsTab";
import FarmerSellListingsTab from "./FarmerSellListingsTab";
import FarmerLabourTab from "./FarmerLabourTab";
import FarmerMachineryTab from "./FarmerMachineryTab";
import styles from "./FarmerDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const FARMER = {
  name: "Ramesh Kumar",
  email: "ramesh@example.com",
  phone: "0300 1234567",
  location: "Chak 45, Punjab",
  joinedDate: "12 Jan 2024",
  avatar: "https://i.pravatar.cc/150?img=11",
  isVerified: true,
  isActive: true,
  totalCrops: 2,
  totalListings: 2,
  totalLabourRequests: 1,
};

export default function FarmerDetail() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("crops");

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/farmers")}>
        <BackIcon /> Back to Farmers
      </button>

      <FarmerProfileCard farmer={FARMER} />

      <FarmerTabs 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        counts={{ crops: 2, listings: 2, labour: 1, machinery: 1 }}
      />

      <div className={styles.tabContent}>
        {activeTab === "crops" && <FarmerCropsTab />}
        {activeTab === "listings" && <FarmerSellListingsTab />}
        {activeTab === "labour" && <FarmerLabourTab />}
        {activeTab === "machinery" && <FarmerMachineryTab />}
      </div>
    </div>
  );
}
