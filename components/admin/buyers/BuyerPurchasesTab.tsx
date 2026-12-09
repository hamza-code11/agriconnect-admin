// src/components/admin/buyers/BuyerPurchasesTab.tsx
"use client";

import styles from "./BuyerPurchasesTab.module.css";

type Purchase = {
  id: string;
  crop: { name: string; image: string; quantity: string; type: string };
  farmer: { name: string; avatar: string; phone: string };
  finalPrice: string;
  totalAmount: string;
  purchasedDate: string;
  status: "Delivered" | "In Transit";
};

const PURCHASES: Purchase[] = [
  {
    id: "p1",
    crop: { name: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop", quantity: "50 qtl", type: "Grain" },
    farmer: { name: "Ramesh Kumar", avatar: "https://i.pravatar.cc/150?img=11", phone: "03001234567" },
    finalPrice: "2,150",
    totalAmount: "107,500",
    purchasedDate: "12 Nov 2024",
    status: "Delivered",
  },
  {
    id: "p2",
    crop: { name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop", quantity: "30 qtl", type: "Grain" },
    farmer: { name: "Suresh Patel", avatar: "https://i.pravatar.cc/150?img=15", phone: "03039988776" },
    finalPrice: "2,800",
    totalAmount: "84,000",
    purchasedDate: "05 Oct 2024",
    status: "Delivered",
  },
];

export default function BuyerPurchasesTab() {
  return (
    <div className={styles.wrapper}>
      {PURCHASES.map((p) => (
        <div key={p.id} className={styles.card}>
          <img src={p.crop.image} alt={p.crop.name} className={styles.cropImage} />
          
          <div className={styles.info}>
            <div className={styles.cropName}>{p.crop.name} • {p.crop.quantity}</div>
            <div className={styles.type}>{p.crop.type}</div>
            <div className={styles.farmerRow}>
              <img src={p.farmer.avatar} alt={p.farmer.name} className={styles.farmerAvatar} />
              <span className={styles.farmerName}>Bought from: {p.farmer.name}</span>
            </div>
            <div className={styles.date}>📅 {p.purchasedDate}</div>
          </div>

          <div className={styles.priceArea}>
            <div className={styles.finalPrice}>PKR {p.finalPrice}</div>
            <div className={styles.pricePer}>per qtl</div>
            <div className={styles.totalAmount}>Total: PKR {p.totalAmount}</div>
            <span className={`${styles.status} ${p.status === "Delivered" ? styles.statusDelivered : styles.statusTransit}`}>
              {p.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
