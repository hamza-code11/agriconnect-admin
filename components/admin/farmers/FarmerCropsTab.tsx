// src/components/admin/farmers/FarmerCropsTab.tsx
"use client";

import styles from "./FarmerCropsTab.module.css";

const DropletIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
  </svg>
);
const ScissorsIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line>
  </svg>
);
const SeedlingIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V12"></path><path d="M12 12C12 8 9 6 4 6c0 5 3 8 8 8z"></path><path d="M12 12c0-4 3-6 8-6 0 5-3 8-8 8z"></path>
  </svg>
);

type Task = { id: string; type: "water" | "harvest" | "sow"; label: string; date: string };
type Crop = {
  id: string; name: string; image: string; status: "Active" | "Completed";
  sowingDate: string; harvestDate: string; acres: number; tasks: Task[];
};

const FARMER_CROPS: Crop[] = [
  {
    id: "c1", name: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=400&auto=format&fit=crop",
    status: "Active", sowingDate: "10 Nov 2024", harvestDate: "20 Apr 2025", acres: 5,
    tasks: [
      { id: "t1", type: "water", label: "Watering", date: "15 Nov 2024" },
      { id: "t2", type: "water", label: "Watering", date: "22 Nov 2024" },
      { id: "t3", type: "harvest", label: "Harvest", date: "20 Apr 2025" },
    ],
  },
  {
    id: "c2", name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop",
    status: "Completed", sowingDate: "01 Jun 2024", harvestDate: "15 Oct 2024", acres: 3,
    tasks: [
      { id: "t4", type: "water", label: "Watering", date: "05 Jun 2024" },
      { id: "t5", type: "harvest", label: "Harvest", date: "15 Oct 2024" },
    ],
  },
];

const getTaskIcon = (type: Task["type"]) => {
  if (type === "water") return <DropletIcon />;
  if (type === "harvest") return <ScissorsIcon />;
  return <SeedlingIcon />;
};

export default function FarmerCropsTab() {
  return (
    <div className={styles.cropsGrid}>
      {FARMER_CROPS.map((crop) => (
        <div key={crop.id} className={styles.cropCard}>
          <img src={crop.image} alt={crop.name} className={styles.cropImage} />
          <div className={styles.cropBody}>
            <div className={styles.cropHeader}>
              <span className={styles.cropName}>{crop.name}</span>
              <span className={`${styles.cropStatus} ${crop.status === "Active" ? styles.statusActive : styles.statusCompleted}`}>
                {crop.status}
              </span>
            </div>
            <span className={styles.cropMeta}>🌱 Sown: {crop.sowingDate} • {crop.acres} acres</span>
            <span className={styles.cropMeta}>🌾 Harvest: {crop.harvestDate}</span>

            <div className={styles.tasksSection}>
              <div className={styles.tasksTitle}>Tasks Schedule</div>
              {crop.tasks.map((t) => (
                <div key={t.id} className={styles.taskItem}>
                  <div className={styles.taskIcon}>{getTaskIcon(t.type)}</div>
                  <span>{t.label}</span>
                  <span className={styles.taskDate}>{t.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
