// src/components/admin/labours/LabourDetail.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LabourProfileCard from "./LabourProfileCard";
import LabourTabs, { type TabKey } from "./LabourTabs";
import LabourJobsTab from "./LabourJobsTab";
import LabourPaymentsTab from "./LabourPaymentsTab";
import LabourSkillsTab from "./LabourSkillsTab";
import styles from "./LabourDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const LABOUR = {
  name: "Muhammad Iqbal",
  email: "iqbal@example.com",
  phone: "0301 1122334",
  location: "Multan, Punjab",
  joinedDate: "20 Feb 2024",
  avatar: "https://i.pravatar.cc/150?img=33",
  isVerified: true,
  isActive: true,
  cnic: "36302-1234567-1",
  totalJobs: 14,
  totalEarnings: "185,000",
  rating: 4.7,
  totalReviews: 12,
};

export default function LabourDetail() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("jobs");

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/labours")}>
        <BackIcon /> Back to Labours
      </button>

      <LabourProfileCard labour={LABOUR} />

      <LabourTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={{ jobs: 14, payments: 14, skills: 1 }}
      />

      <div className={styles.tabContent}>
        {activeTab === "jobs" && <LabourJobsTab />}
        {activeTab === "payments" && <LabourPaymentsTab />}
        {activeTab === "skills" && <LabourSkillsTab />}
      </div>
    </div>
  );
}
