// src/components/admin/buyers/BuyerDetail.tsx
"use client";

import { useRouter, useParams } from "next/navigation";
import BuyerProfileCard from "./BuyerProfileCard";
import BuyerOffersTab from "./BuyerOffersTab";
import { useBuyerProfile } from "@/hooks/useBuyerDetail";
import styles from "./BuyerDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function BuyerDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";

  const { profile, isLoading, error } = useBuyerProfile(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/buyers")}>
          <BackIcon /> Back to Buyers
        </button>
        <div className={styles.loadingMsg}>Loading buyer details...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/buyers")}>
          <BackIcon /> Back to Buyers
        </button>
        <div className={styles.errorMsg}>Failed to load buyer details.</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/buyers")}>
        <BackIcon /> Back to Buyers
      </button>

      <BuyerProfileCard buyer={profile.buyer} />

      <div className={styles.tabContent}>
        <BuyerOffersTab buyerId={id} />
      </div>
    </div>
  );
}
