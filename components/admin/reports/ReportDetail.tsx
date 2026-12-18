// src/components/admin/reports/ReportDetail.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import AppImage from "@/components/ui/AppImage";
import { useToast } from "@/context/ToastContext";
import { useReportDetail, useReports } from "@/hooks/useReports";
import type { ReportStatus } from "@/types/report";
import styles from "./ReportDetail.module.css";

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const TYPE_LABELS: Record<string, string> = {
  app_issue: "App Issue",
  user_issue: "User Issue",
  admin_issue: "Admin Issue",
  other: "Other",
};

export default function ReportDetail() {
  const router = useRouter();
  const params = useParams();
  const id = (params?.id as string) || "";
  const { showToast } = useToast();

  const { report, isLoading, error, refetch } = useReportDetail(id);
  const { updateStatus, isUpdating } = useReports();

  const [response, setResponse] = useState("");
  const [status, setStatus] = useState<ReportStatus>("pending");

  // Prefill once report loads
  if (report && status === "pending" && response === "" && report.status !== "pending") {
    setStatus(report.status);
    setResponse(report.admin_response || "");
  }

  const handleSubmit = async () => {
    if (!report) return;
    try {
      await updateStatus({ id: String(report.id), status, admin_response: response.trim() || undefined });
      refetch();
    } catch (e) {}
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/reports")}>
          <BackIcon /> Back to Reports
        </button>
        <div className={styles.loadingMsg}>Loading report...</div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push("/reports")}>
          <BackIcon /> Back to Reports
        </button>
        <div className={styles.errorMsg}>Failed to load report.</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/reports")}>
        <BackIcon /> Back to Reports
      </button>

      {/* Report header */}
      <div className={styles.card}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>{report.subject}</h1>
          <span className={`${styles.statusBadge} ${styles["status_" + report.status]}`}>
            {report.status}
          </span>
        </div>
        <div className={styles.metaRow}>
          <span>Type: <strong>{TYPE_LABELS[report.type]}</strong></span>
          <span>Submitted: <strong>{report.created_at}</strong></span>
        </div>
        <p className={styles.description}>{report.description}</p>
      </div>

      {/* Reporter */}
      <div className={styles.card}>
        <div className={styles.sectionTitle}>Reported By</div>
        <div className={styles.userRow}>
          <AppImage
            src={report.user.avatar}
            alt={report.user.name}
            className={styles.avatar}
            fallbackText={report.user.name.charAt(0).toUpperCase()}
          />
          <div>
            <div className={styles.userName}>{report.user.name}</div>
            <div className={styles.userMeta}>
              {report.user.email} · {report.user.phone} · {report.user.role}
            </div>
          </div>
        </div>
      </div>

      {/* Images */}
      {report.images.length > 0 && (
        <div className={styles.card}>
          <div className={styles.sectionTitle}>Images ({report.images.length})</div>
          <div className={styles.imageGrid}>
            {report.images.map((img, idx) => (
              <a
                key={idx}
                href={`${process.env.NEXT_PUBLIC_STORAGE_URL || "http://localhost:8000/storage"}/${img}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.imageCard}
              >
                <AppImage
                  src={img}
                  alt={`Image ${idx + 1}`}
                  className={styles.imageThumb}
                  fallbackText="?"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Voices */}
      {report.voices.length > 0 && (
        <div className={styles.card}>
          <div className={styles.sectionTitle}>Voice Notes ({report.voices.length})</div>
          <div className={styles.voiceList}>
            {report.voices.map((voice, idx) => (
              <div key={idx} className={styles.voiceItem}>
                <span>Voice {idx + 1}</span>
                <audio
                  controls
                  src={`${process.env.NEXT_PUBLIC_STORAGE_URL || "http://localhost:8000/storage"}/${voice}`}
                  style={{ width: "100%" }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin response */}
      <div className={styles.card}>
        <div className={styles.sectionTitle}>Admin Response</div>
        <div className={styles.statusOptions}>
          {(["pending", "reviewing", "resolved", "rejected"] as ReportStatus[]).map((s) => (
            <button
              key={s}
              type="button"
              className={`${styles.statusChip} ${status === s ? styles.statusChipActive : ""}`}
              onClick={() => setStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <textarea
          className={styles.textarea}
          placeholder="Write your response to this user..."
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          rows={5}
          maxLength={2000}
        />

        <div className={styles.submitRow}>
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={isUpdating}
          >
            {isUpdating ? "Updating..." : "Save Response"}
          </button>
        </div>

        {report.reviewed_at && (
          <p className={styles.reviewedInfo}>
            Last reviewed: {report.reviewed_at}
          </p>
        )}
      </div>
    </div>
  );
}
