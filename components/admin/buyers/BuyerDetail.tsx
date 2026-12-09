// src/components/admin/buyers/BuyerDetail.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BuyerProfileCard from "./BuyerProfileCard";
import BuyerTabs, { type TabKey } from "./BuyerTabs";
import BuyerOffersTab from "./BuyerOffersTab";
import BuyerPurchasesTab from "./BuyerPurchasesTab";
import styles from "./BuyerDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const BUYER = {
  name: "Ali Ahmed",
  email: "ali@example.com",
  phone: "0300 7654321",
  location: "Lahore, Punjab",
  joinedDate: "15 Jan 2024",
  avatar: "https://i.pravatar.cc/150?img=12",
  isVerified: true,
  isActive: true,
  totalOffers: 5,
  totalPurchases: 3,
  totalSpent: "45,000",
};

export default function BuyerDetail() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("offers");

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/buyers")}>
        <BackIcon /> Back to Buyers
      </button>

      <BuyerProfileCard buyer={BUYER} />

      <BuyerTabs 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        counts={{ offers: 5, purchases: 3 }}
      />

      <div className={styles.tabContent}>
        {activeTab === "offers" && <BuyerOffersTab />}
        {activeTab === "purchases" && <BuyerPurchasesTab />}
      </div>
    </div>
  );
}
