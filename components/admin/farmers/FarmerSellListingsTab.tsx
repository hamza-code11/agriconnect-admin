// src/components/admin/farmers/FarmerSellListingsTab.tsx
"use client";

import styles from "./FarmerSellListingsTab.module.css";

type BuyerOffer = { id: string; buyerName: string; buyerAvatar: string; price: string; time: string };
type SellListing = {
  id: string; cropName: string; image: string; quantity: string; price: string;
  status: "Active" | "Sold"; postedDate: string; offers: BuyerOffer[];
};

const LISTINGS: SellListing[] = [
  {
    id: "l1", cropName: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop",
    quantity: "50 qtl", price: "2,200", status: "Active", postedDate: "12 Nov 2024",
    offers: [
      { id: "o1", buyerName: "Ali Ahmed", buyerAvatar: "https://i.pravatar.cc/150?img=12", price: "2,000", time: "Today, 10:30 AM" },
      { id: "o2", buyerName: "Bilal Khan", buyerAvatar: "https://i.pravatar.cc/150?img=16", price: "2,100", time: "Yesterday, 5:00 PM" },
    ],
  },
  {
    id: "l2", cropName: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop",
    quantity: "30 qtl", price: "2,800", status: "Sold", postedDate: "01 Oct 2024",
    offers: [
      { id: "o3", buyerName: "Ali Ahmed", buyerAvatar: "https://i.pravatar.cc/150?img=12", price: "2,800", time: "05 Oct 2024" },
    ],
  },
];

export default function FarmerSellListingsTab() {
  return (
    <div className={styles.listingsWrapper}>
      {LISTINGS.map((listing) => (
        <div key={listing.id} className={styles.listingCard}>
          <div className={styles.listingTop}>
            <img src={listing.image} alt={listing.cropName} className={styles.cropImage} />
            <div className={styles.listingInfo}>
              <div className={styles.cropName}>{listing.cropName} • {listing.quantity}</div>
              <div className={styles.price}>PKR {listing.price} / qtl</div>
              <div className={styles.meta}>Posted: {listing.postedDate}</div>
            </div>
            <span className={`${styles.listingStatus} ${listing.status === "Active" ? styles.statusActive : styles.statusSold}`}>
              {listing.status}
            </span>
          </div>

          <div className={styles.offersSection}>
            <div className={styles.offersTitle}>Buyer Offers ({listing.offers.length})</div>
            {listing.offers.map((offer) => (
              <div key={offer.id} className={styles.offerRow}>
                <img src={offer.buyerAvatar} alt={offer.buyerName} className={styles.offerAvatar} />
                <span className={styles.offerUser}>{offer.buyerName}</span>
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
