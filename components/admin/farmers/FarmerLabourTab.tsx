// src/components/admin/farmers/FarmerLabourTab.tsx
"use client";

import styles from "./FarmerSellListingsTab.module.css";

type LabourOffer = { id: string; labourName: string; labourAvatar: string; price: string; time: string };
type LabourRequest = {
  id: string; workType: string; workersRequired: number; date: string;
  offeredPrice: string; status: "Open" | "Closed"; offers: LabourOffer[];
};

const REQUESTS: LabourRequest[] = [
  {
    id: "lr1", workType: "Wheat Harvesting", workersRequired: 5, date: "20 Nov 2024",
    offeredPrice: "1,500", status: "Open",
    offers: [
      { id: "lo1", labourName: "Hamza Ali", labourAvatar: "https://i.pravatar.cc/150?img=14", price: "1,400", time: "Today, 9:00 AM" },
      { id: "lo2", labourName: "Zain Ali", labourAvatar: "https://i.pravatar.cc/150?img=18", price: "1,500", time: "Yesterday" },
      { id: "lo3", labourName: "Hamza Ali", labourAvatar: "https://i.pravatar.cc/150?img=14", price: "1,450", time: "2 days ago" },
    ],
  },
];

export default function FarmerLabourTab() {
  return (
    <div className={styles.listingsWrapper}>
      {REQUESTS.map((req) => (
        <div key={req.id} className={styles.listingCard}>
          <div className={styles.listingTop}>
            <div className={styles.listingInfo}>
              <div className={styles.cropName}>{req.workType} ({req.workersRequired} Workers)</div>
              <div className={styles.price}>Offered: PKR {req.offeredPrice} / day</div>
              <div className={styles.meta}>Date: {req.date}</div>
            </div>
            <span className={`${styles.listingStatus} ${req.status === "Open" ? styles.statusActive : styles.statusSold}`}>
              {req.status}
            </span>
          </div>

          <div className={styles.offersSection}>
            <div className={styles.offersTitle}>Labour Offers ({req.offers.length})</div>
            {req.offers.map((offer) => (
              <div key={offer.id} className={styles.offerRow}>
                <img src={offer.labourAvatar} alt={offer.labourName} className={styles.offerAvatar} />
                <span className={styles.offerUser}>{offer.labourName}</span>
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