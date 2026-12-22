// src/services/admin-scan.service.ts
import { api } from "@/lib/api";
import type {
  AdminScansResponse,
  AdminScanDetailResponse,
} from "@/types/admin-scan";

export const adminScanService = {
  getScans: async (params: {
    page?: number;
    per_page?: number;
    search?: string;
    role?: string;
    status?: string;
    severity?: string;
  }): Promise<AdminScansResponse> => {
    const res = await api.get("/admin/scans", { params });
    return res.data;
  },

  getScan: async (id: string): Promise<AdminScanDetailResponse> => {
    const res = await api.get(`/admin/scans/${id}`);
    return res.data;
  },

  deleteScan: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/admin/scans/${id}`);
    return res.data;
  },
};
