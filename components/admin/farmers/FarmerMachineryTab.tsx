// src/components/admin/farmers/FarmerMachineryTab.tsx
"use client";

import styles from "./FarmerSellListingsTab.module.css";

type MachineryOffer = { id: string; ownerName: string; ownerAvatar: string; price: string; time: string };
type MachineryRequest = {
  id: string; machineType: string; duration: string; date: string;
  offeredPrice: string; status: "Pending" | "Rented"; offers: MachineryOffer[];
};

const MACHINERY_REQUESTS: MachineryRequest[] = [
  {
    id: "mr1", machineType: "Tractor", duration: "3 Days", date: "18 Nov 2024",
    offeredPrice: "4,500", status: "Pending",
    offers: [
      { id: "mo1", ownerName: "Suresh Patel", ownerAvatar: "https://i.pravatar.cc/150?img=15", price: "4,000", time: "Today, 11:00 AM" },
      { id: "mo2", ownerName: "Another Owner", ownerAvatar: "https://i.pravatar.cc/150?img=20", price: "4,500", time: "Yesterday" },
    ],
  },
];

export default function FarmerMachineryTab() {
  return (
    <div className={styles.listingsWrapper}>
      {MACHINERY_REQUESTS.map((req) => (
        <div key={req.id} className={styles.listingCard}>
          <div className={styles.listingTop}>
            <div className={styles.listingInfo}>
              <div className={styles.cropName}>{req.machineType} ({req.duration})</div>
              <div className={styles.price}>Offered: PKR {req.offeredPrice}</div>
              <div className={styles.meta}>Date: {req.date}</div>
            </div>
            <span className={`${styles.listingStatus} ${req.status === "Pending" ? styles.statusActive : styles.statusSold}`}>
              {req.status}
            </span>
          </div>

          <div className={styles.offersSection}>
            <div className={styles.offersTitle}>Owner Offers ({req.offers.length})</div>
            {req.offers.map((offer) => (
              <div key={offer.id} className={styles.offerRow}>
                <img src={offer.ownerAvatar} alt={offer.ownerName} className={styles.offerAvatar} />
                <span className={styles.offerUser}>{offer.ownerName}</span>
                <span className={styles.offerPrice}>PKR {offer.price}</span>
                <span className={styles.offerDate}>{offer.time}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}