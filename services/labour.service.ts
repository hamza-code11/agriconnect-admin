// src/services/labour.service.ts
import { api } from "@/lib/api";
import type { GetLaboursParams, GetLaboursResponse } from "@/types/labour";

export const labourService = {
  // Get paginated labours list — /admin/users with role=Labour filter
  getLabours: async (params: GetLaboursParams): Promise<GetLaboursResponse> => {
    const response = await api.get("/admin/users", {
      params: { ...params, role: "Labour" },
    });
    return response.data;
  },

  deleteLabour: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  toggleLabourStatus: async (id: string): Promise<{ message: string; isActive: boolean }> => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },
};
