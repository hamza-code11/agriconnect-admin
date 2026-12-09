// src/components/admin/labours/LabourSkillsTab.tsx
"use client";

import styles from "./LabourSkillsTab.module.css";

const SKILLS = [
  "Wheat Harvesting",
  "Cotton Picking",
  "Rice Planting",
  "Tractor Driving",
  "Irrigation",
  "Pesticide Spraying",
];

const CROPS_WORKED = ["Wheat", "Cotton", "Rice", "Sugarcane", "Maize"];

export default function LabourSkillsTab() {
  return (
    <div className={styles.wrapper}>
      {/* Skills Card */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Skills</div>
        <div className={styles.chipRow}>
          {SKILLS.map((skill) => (
            <span key={skill} className={styles.chip}>{skill}</span>
          ))}
        </div>
      </div>

      {/* Crops Worked On */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Crops Worked On</div>
        <div className={styles.chipRow}>
          {CROPS_WORKED.map((crop) => (
            <span key={crop} className={`${styles.chip} ${styles.chipCrop}`}>{crop}</span>
          ))}
        </div>
      </div>

      {/* Info Grid */}
      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <div className={styles.infoLabel}>Experience</div>
          <div className={styles.infoValue}>3+ Years</div>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoLabel}>Availability</div>
          <div className={`${styles.infoValue} ${styles.available}`}>Available</div>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoLabel}>Daily Wage Range</div>
          <div className={styles.infoValue}>PKR 1,200 – 1,800</div>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoLabel}>Working Area</div>
          <div className={styles.infoValue}>Multan, Khanewal</div>
        </div>
      </div>
    </div>
  );
}
