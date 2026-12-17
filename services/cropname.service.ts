// src/services/cropname.service.ts
import { api } from "@/lib/api";
import type { Cropname, GetCropsParams, GetCropsResponse } from "@/types/cropname";

export const cropnameService = {
  getCrops: async (params: GetCropsParams): Promise<GetCropsResponse> => {
    const response = await api.get("/crops", { params });
    return response.data;
  },

  addCrop: async (name: string): Promise<{ message: string; crop: Cropname }> => {
    const response = await api.post("/admin/crops", { name });
    return response.data;
  },

  updateCrop: async (id: string, name: string): Promise<{ message: string; crop: Cropname }> => {
    const response = await api.put(`/admin/crops/${id}`, { name });
    return response.data;
  },

  deleteCrop: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/crops/${id}`);
    return response.data;
  },
};
