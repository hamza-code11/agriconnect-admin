// src/services/farmer.service.ts
import { api } from "@/lib/api";
import type { GetFarmersParams, GetFarmersResponse } from "@/types/farmer";

export const farmerService = {
  // Get paginated farmers list — /admin/users with role=Farmer filter
  getFarmers: async (params: GetFarmersParams): Promise<GetFarmersResponse> => {
    const response = await api.get("/admin/users", {
      params: { ...params, role: "Farmer" },  // backend Role map karta hai
    });
    return response.data;
  },

  deleteFarmer: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  toggleFarmerStatus: async (id: string): Promise<{ message: string; isActive: boolean }> => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },
};