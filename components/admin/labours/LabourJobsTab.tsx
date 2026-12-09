// src/components/admin/labours/LabourJobsTab.tsx
"use client";

import styles from "./LabourJobsTab.module.css";

type Job = {
  id: string;
  farmer: { name: string; avatar: string; phone: string };
  crop: { name: string; image: string; type: string };
  workType: string;
  days: number;
  wagePerDay: string;
  totalWage: string;
  startDate: string;
  endDate: string;
  status: "Completed" | "Ongoing" | "Cancelled";
};

const JOBS: Job[] = [
  {
    id: "j1",
    farmer: { name: "Ramesh Kumar", avatar: "https://i.pravatar.cc/150?img=11", phone: "03001234567" },
    crop: { name: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop", type: "Grain" },
    workType: "Harvesting",
    days: 5,
    wagePerDay: "1,500",
    totalWage: "7,500",
    startDate: "10 Nov 2024",
    endDate: "15 Nov 2024",
    status: "Completed",
  },
  {
    id: "j2",
    farmer: { name: "Gurpreet Singh", avatar: "https://i.pravatar.cc/150?img=13", phone: "03019988776" },
    crop: { name: "Cotton", image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=200&auto=format&fit=crop", type: "Fiber" },
    workType: "Picking",
    days: 8,
    wagePerDay: "1,800",
    totalWage: "14,400",
    startDate: "01 Nov 2024",
    endDate: "09 Nov 2024",
    status: "Completed",
  },
  {
    id: "j3",
    farmer: { name: "Suresh Patel", avatar: "https://i.pravatar.cc/150?img=15", phone: "03039988776" },
    crop: { name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop", type: "Grain" },
    workType: "Planting",
    days: 3,
    wagePerDay: "1,400",
    totalWage: "4,200",
    startDate: "20 Nov 2024",
    endDate: "Ongoing",
    status: "Ongoing",
  },
];

export default function LabourJobsTab() {
  return (
    <div className={styles.wrapper}>
      {JOBS.map((job) => (
        <div key={job.id} className={styles.card}>
          {/* Farmer Header */}
          <div className={styles.cardHeader}>
            <img src={job.farmer.avatar} alt={job.farmer.name} className={styles.farmerAvatar} />
            <div className={styles.headerInfo}>
              <div className={styles.farmerName}>Worked for: {job.farmer.name}</div>
              <div className={styles.farmerPhone}>📞 {job.farmer.phone}</div>
            </div>
            <span className={`${styles.status} ${job.status === "Completed" ? styles.statusCompleted : job.status === "Ongoing" ? styles.statusOngoing : styles.statusCancelled}`}>
              {job.status}
            </span>
          </div>

          {/* Crop + Work Info */}
          <div className={styles.body}>
            <img src={job.crop.image} alt={job.crop.name} className={styles.cropImage} />
            <div className={styles.cropInfo}>
              <div className={styles.cropName}>{job.crop.name} <span className={styles.cropType}>({job.crop.type})</span></div>
              <div className={styles.workType}>Work: <b>{job.workType}</b></div>
              <div className={styles.dateRange}>📅 {job.startDate} → {job.endDate}</div>
            </div>
            <div className={styles.wageArea}>
              <div className={styles.totalWage}>PKR {job.totalWage}</div>
              <div className={styles.wagePerDay}>PKR {job.wagePerDay} × {job.days} days</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
