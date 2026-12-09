// src/components/admin/buyers/BuyerOffersTab.tsx
"use client";

import styles from "./BuyerOffersTab.module.css";

type OfferHistory = { id: string; price: string; time: string };
type Offer = {
  id: string;
  crop: { name: string; image: string; quantity: string; type: string };
  farmer: { name: string; avatar: string };
  status: "Pending" | "Accepted" | "Rejected";
  history: OfferHistory[];
};

const OFFERS: Offer[] = [
  {
    id: "o1",
    crop: { name: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop", quantity: "50 qtl", type: "Grain" },
    farmer: { name: "Ramesh Kumar", avatar: "https://i.pravatar.cc/150?img=11" },
    status: "Pending",
    history: [
      { id: "h1", price: "2,000", time: "Today, 10:30 AM" },
      { id: "h2", price: "2,100", time: "Yesterday, 4:00 PM" },
      { id: "h3", price: "2,150", time: "2 days ago" },
    ],
  },
  {
    id: "o2",
    crop: { name: "Cotton", image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=200&auto=format&fit=crop", quantity: "20 qtl", type: "Fiber" },
    farmer: { name: "Gurpreet Singh", avatar: "https://i.pravatar.cc/150?img=13" },
    status: "Accepted",
    history: [
      { id: "h4", price: "7,000", time: "1 day ago" },
    ],
  },
  {
    id: "o3",
    crop: { name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop", quantity: "30 qtl", type: "Grain" },
    farmer: { name: "Suresh Patel", avatar: "https://i.pravatar.cc/150?img=15" },
    status: "Rejected",
    history: [
      { id: "h5", price: "2,600", time: "3 days ago" },
      { id: "h6", price: "2,700", time: "4 days ago" },
    ],
  },
];

export default function BuyerOffersTab() {
  return (
    <div className={styles.wrapper}>
      {OFFERS.map((offer) => (
        <div key={offer.id} className={styles.card}>
          {/* Crop + Farmer Header */}
          <div className={styles.cardHeader}>
            <img src={offer.crop.image} alt={offer.crop.name} className={styles.cropImage} />
            <div className={styles.cropInfo}>
              <div className={styles.cropName}>{offer.crop.name}</div>
              <div className={styles.meta}>{offer.crop.type} • Qty: {offer.crop.quantity}</div>
              <div className={styles.farmerRow}>
                <img src={offer.farmer.avatar} alt={offer.farmer.name} className={styles.farmerAvatar} />
                <span className={styles.farmerName}>Offered to: {offer.farmer.name}</span>
              </div>
            </div>
            <span className={`${styles.status} ${offer.status === "Pending" ? styles.statusPending : offer.status === "Accepted" ? styles.statusAccepted : styles.statusRejected}`}>
              {offer.status}
            </span>
          </div>

          {/* Offer History */}
          <div className={styles.historySection}>
            <div className={styles.historyTitle}>Offer History ({offer.history.length} times)</div>
            {offer.history.map((h, idx) => (
              <div key={h.id} className={styles.historyRow}>
                <span className={styles.attemptNo}>#{idx + 1}</span>
                <span className={styles.historyTime}>{h.time}</span>
                <span className={styles.historyPrice}>PKR {h.price}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

