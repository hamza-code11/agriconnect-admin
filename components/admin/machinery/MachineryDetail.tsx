// src/components/admin/machinery/MachineryDetail.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MachineryProfileCard from "./MachineryProfileCard";
import MachineryTabs, { type TabKey } from "./MachineryTabs";
import MachineryBookingsTab from "./MachineryBookingsTab";
import MachineryOwnerTab from "./MachineryOwnerTab";
import MachineryMaintenanceTab from "./MachineryMaintenanceTab";
import styles from "./MachineryDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const MACHINE = {
  name: "John Deere 5050D",
  type: "Tractor",
  image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1f?q=80&w=400&auto=format&fit=crop",
  modelYear: "2022",
  registrationNo: "LES-1234",
  location: "Chak 45, Punjab",
  ownerName: "Ramesh Kumar",
  ownerPhone: "03001234567",
  pricePerDay: "8,000",
  status: "Available",
  totalBookings: 18,
  totalEarnings: "144,000",
  rating: 4.8,
  totalReviews: 15,
};

export default function MachineryDetail() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("bookings");

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/machinery")}>
        <BackIcon /> Back to Machinery
      </button>

      <MachineryProfileCard machine={MACHINE} />

      <MachineryTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={{ bookings: 18, owner: 1, maintenance: 1 }}
      />

      <div className={styles.tabContent}>
        {activeTab === "bookings" && <MachineryBookingsTab />}
        {activeTab === "owner" && <MachineryOwnerTab machine={MACHINE} />}
        {activeTab === "maintenance" && <MachineryMaintenanceTab />}
      </div>
    </div>
  );
}
