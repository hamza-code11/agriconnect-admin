// src/services/dashboard.service.ts
import { api } from "@/lib/api";

export type DashboardStats = {
  farmers: number;
  buyers: number;
  labours: number;
  machinery: number;
};

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get("/admin/dashboard-stats");
    return response.data;
  },
};
