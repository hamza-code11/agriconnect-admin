// src/components/admin/scans/ScanDetail.tsx
"use client";

import { useRouter, useParams } from "next/navigation";
import AppImage from "@/components/ui/AppImage";
import { useAdminScanDetail } from "@/hooks/useAdminScans";
import styles from "./ScanDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const ROLE_LABELS: Record<string, string> = {
  farmer: "Farmer",
  buyer: "Buyer",
  labourer: "Labour",
  machinery_provider: "Machinery",
};

const SEVERITY_LABELS: Record<string, string> = {
  none: "Healthy",
  mild: "Mild",
  moderate: "Moderate",
  severe: "Severe",
  unknown: "Unknown",
};

export default function ScanDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";

  const { scan, isLoading, error } = useAdminScanDetail(id);

  const backButton = (
    <button type="button" className={styles.backBtn} onClick={() => router.push("/scans")}>
      <BackIcon /> Back to Scans
    </button>
  );

  if (isLoading) {
    return (
      <div className={styles.container}>
        {backButton}
        <div className={styles.loadingMsg}>Loading scan...</div>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className={styles.container}>
        {backButton}
        <div className={styles.errorMsg}>Failed to load scan.</div>
      </div>
    );
  }

  const report = scan.details;

  const sections = [
    { title: "Symptoms", items: report?.symptoms },
    { title: "Treatment", items: report?.treatment },
    { title: "Prevention", items: report?.prevention },
  ].filter((section) => section.items && section.items.length > 0);

  const scanInfo = [
    { label: "Severity", value: SEVERITY_LABELS[scan.severity] || scan.severity },
    { label: "Confidence", value: `${scan.confidence.toFixed(1)}%` },
    { label: "Prediction", value: scan.prediction },
    { label: "Scanned", value: scan.created_at },
  ];

    return (
    <div className={styles.container}>
      {/* Top bar */}
      <div className={styles.topBar}>
        {backButton}
        <div className={styles.headerRow}>
          <h1 className={styles.title}>
            {scan.crop_name || "Unknown"} — {scan.disease_name || "Unknown"}
          </h1>
          <span
            className={`${styles.statusBadge} ${
              scan.is_healthy ? styles.statusHealthy : styles.statusDisease
            }`}
          >
            {scan.is_healthy ? "Healthy" : "Disease"}
          </span>
        </div>
      </div>

      {/* Row 1: image + details */}
      <div className={`${styles.hero} ${scan.image ? "" : styles.heroNoImage}`}>
        {scan.image && (
          <div className={styles.imageContainer}>
            <AppImage src={scan.image} alt="Scan" className={styles.image} fallbackText="?" />
          </div>
        )}

        <div className={styles.details}>
          <dl className={styles.statsGrid}>
            {scanInfo.map((item) => (
              <div key={item.label} className={styles.stat}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.card}>
            <div className={styles.sectionTitle}>Scanned By</div>
            <div className={styles.userRow}>
              <AppImage
                src={scan.user.avatar}
                alt={scan.user.name}
                className={styles.userAvatar}
                fallbackText={scan.user.name.charAt(0).toUpperCase()}
              />
              <div className={styles.userInfo}>
                <div className={styles.userName}>{scan.user.name}</div>
                <div className={styles.userMeta}>
                  {[scan.user.email, scan.user.phone, ROLE_LABELS[scan.user.role] || scan.user.role]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.sectionTitle}>About</div>
            <p className={styles.text}>
              {report?.description || "No description available."}
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: equal height report cards */}
      {sections.length > 0 && (
        <div className={styles.reportGrid}>
          {sections.map((section) => (
            <div key={section.title} className={styles.card}>
              <div className={styles.sectionTitle}>{section.title}</div>
              <ul className={styles.list}>
                {section.items?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
