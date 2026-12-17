// src/services/buyer.service.ts
import { api } from "@/lib/api";
import type { GetBuyersParams, GetBuyersResponse } from "@/types/buyer";

export const buyerService = {
  // Get paginated buyers list — /admin/users with role=Buyer filter
  getBuyers: async (params: GetBuyersParams): Promise<GetBuyersResponse> => {
    const response = await api.get("/admin/users", {
      params: { ...params, role: "Buyer" },
    });
    return response.data;
  },

  deleteBuyer: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  toggleBuyerStatus: async (id: string): Promise<{ message: string; isActive: boolean }> => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },
};
