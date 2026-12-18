// src/services/report.service.ts
import { api } from "@/lib/api";
import type { ReportsResponse, ReportDetailResponse, ReportStatus } from "@/types/report";

export const reportService = {
  // Admin: get paginated reports list
  getReports: async (params: {
    page?: number;
    per_page?: number;
    search?: string;
    status?: string;
    type?: string;
    role?: string;
  }): Promise<ReportsResponse> => {
    const res = await api.get("/admin/reports", { params });
    return res.data;
  },

  // Admin: get single report detail
  getReport: async (id: string): Promise<ReportDetailResponse> => {
    const res = await api.get(`/admin/reports/${id}`);
    return res.data;
  },

  // Admin: update status + respond
  updateReportStatus: async (
    id: string,
    data: { status: ReportStatus; admin_response?: string }
  ): Promise<{ message: string }> => {
    const res = await api.patch(`/admin/reports/${id}/status`, data);
    return res.data;
  },

  // Admin: delete report
  deleteReport: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/admin/reports/${id}`);
    return res.data;
  },
};
