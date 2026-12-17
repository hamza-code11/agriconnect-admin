// src/services/farmer-detail.service.ts
import { api } from "@/lib/api";
import type {
  FarmerProfileResponse,
  FarmerCropItem,
  FarmerSellCropDetail,
  FarmerLabourRequest,
  FarmerMachineryBooking,
} from "@/types/farmer-detail";

export const farmerDetailService = {
  getProfile: async (id: string): Promise<FarmerProfileResponse> => {
    const res = await api.get(`/admin/farmers/${id}/profile`);
    return res.data;
  },

  getCrops: async (id: string): Promise<{ data: FarmerCropItem[] }> => {
    const res = await api.get(`/admin/farmers/${id}/crops`);
    return res.data;
  },

  getSellCrops: async (id: string): Promise<{ data: FarmerSellCropDetail[] }> => {
    const res = await api.get(`/admin/farmers/${id}/sell-crops`);
    return res.data;
  },

  getLabourRequests: async (id: string): Promise<{ data: FarmerLabourRequest[] }> => {
    const res = await api.get(`/admin/farmers/${id}/labour-requests`);
    return res.data;
  },

  getMachineryBookings: async (id: string): Promise<{ data: FarmerMachineryBooking[] }> => {
    const res = await api.get(`/admin/farmers/${id}/machinery-bookings`);
    return res.data;
  },
};
