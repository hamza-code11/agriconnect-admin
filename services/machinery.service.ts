// src/services/machinery.service.ts
import { api } from "@/lib/api";
import type {
  GetMachineryProvidersParams,
  GetMachineryProvidersResponse,
} from "@/types/machinery";

export const machineryService = {
  // Get paginated machinery providers list — /admin/users with role=Machinery filter
  getProviders: async (
    params: GetMachineryProvidersParams
  ): Promise<GetMachineryProvidersResponse> => {
    const response = await api.get("/admin/users", {
      params: { ...params, role: "Machinery" },
    });
    return response.data;
  },

  deleteProvider: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  toggleProviderStatus: async (
    id: string
  ): Promise<{ message: string; isActive: boolean }> => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },
};
