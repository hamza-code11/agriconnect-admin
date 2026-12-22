// src/types/admin-scan.ts
export type ScanSeverity = "none" | "mild" | "moderate" | "severe" | "unknown";

export type ScanUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  role: string;
};

export type AdminScan = {
  id: number;
  image: string | null;
  crop_name: string | null;
  disease_name: string | null;
  prediction: string;
  confidence: number;
  is_healthy: boolean;
  severity: ScanSeverity;
  created_at: string;
  user: ScanUser;
};

export type AdminScansResponse = {
  data: AdminScan[];
  current_page: number;
  last_page: number;
  total: number;
  summary: {
    total_scans: number;
    healthy_scans: number;
    disease_scans: number;
  };
};

export type ScanReportDetails = {
  crop: string;
  crop_ur?: string;
  disease: string;
  disease_ur?: string;
  is_healthy: boolean;
  severity: string;
  confidence: number;
  description: string;
  description_ur?: string;
  symptoms: string[];
  symptoms_ur?: string[];
  treatment: string[];
  treatment_ur?: string[];
  prevention: string[];
  prevention_ur?: string[];
  is_fallback?: boolean;
};

export type AdminScanDetail = AdminScan & {
  details: ScanReportDetails | null;
};

export type AdminScanDetailResponse = {
  data: AdminScanDetail;
};
