// src/components/admin/labours/LabourPaymentsTab.tsx
"use client";

import styles from "./LabourPaymentsTab.module.css";

type Payment = {
  id: string;
  farmer: { name: string; avatar: string };
  jobRef: string;
  amount: string;
  method: "Cash" | "Bank Transfer" | "JazzCash" | "EasyPaisa";
  date: string;
  transactionId: string;
  status: "Paid" | "Pending" | "Failed";
};

const PAYMENTS: Payment[] = [
  {
    id: "pay1",
    farmer: { name: "Ramesh Kumar", avatar: "https://i.pravatar.cc/150?img=11" },
    jobRef: "Wheat Harvesting (5 days)",
    amount: "7,500",
    method: "Cash",
    date: "15 Nov 2024",
    transactionId: "CASH-001",
    status: "Paid",
  },
  {
    id: "pay2",
    farmer: { name: "Gurpreet Singh", avatar: "https://i.pravatar.cc/150?img=13" },
    jobRef: "Cotton Picking (8 days)",
    amount: "14,400",
    method: "Bank Transfer",
    date: "09 Nov 2024",
    transactionId: "TXN-45879213",
    status: "Paid",
  },
  {
    id: "pay3",
    farmer: { name: "Suresh Patel", avatar: "https://i.pravatar.cc/150?img=15" },
    jobRef: "Rice Planting (3 days)",
    amount: "4,200",
    method: "JazzCash",
    date: "—",
    transactionId: "PENDING",
    status: "Pending",
  },
];

export default function LabourPaymentsTab() {
  const totalPaid = "21,900";
  const totalPending = "4,200";

  return (
    <div className={styles.wrapper}>
      {/* Summary Strip */}
      <div className={styles.summaryStrip}>
        <div className={styles.summaryBox}>
          <div className={styles.summaryLabel}>Total Paid</div>
          <div className={styles.summaryValue}>PKR {totalPaid}</div>
        </div>
        <div className={styles.summaryBox}>
          <div className={styles.summaryLabel}>Pending</div>
          <div className={`${styles.summaryValue} ${styles.pendingValue}`}>PKR {totalPending}</div>
        </div>
      </div>

      {/* Payments Table */}
      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <div>Farmer</div>
          <div>Job</div>
          <div>Method</div>
          <div>Date</div>
          <div className={styles.alignRight}>Amount</div>
          <div className={styles.alignRight}>Status</div>
        </div>

        {PAYMENTS.map((p) => (
          <div key={p.id} className={styles.tableRow}>
            <div className={styles.farmerCell}>
              <img src={p.farmer.avatar} alt={p.farmer.name} className={styles.farmerAvatar} />
              <span className={styles.farmerName}>{p.farmer.name}</span>
            </div>
            <div className={styles.jobCell}>{p.jobRef}</div>
            <div>
              <span className={styles.methodBadge}>{p.method}</span>
            </div>
            <div className={styles.dateCell}>{p.date}</div>
            <div className={`${styles.amountCell} ${styles.alignRight}`}>PKR {p.amount}</div>
            <div className={styles.alignRight}>
              <span className={`${styles.status} ${p.status === "Paid" ? styles.statusPaid : p.status === "Pending" ? styles.statusPending : styles.statusFailed}`}>
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
