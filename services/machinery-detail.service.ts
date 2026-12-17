// src/services/machinery-detail.service.ts
import { api } from "@/lib/api";
import type {
  ProviderProfileResponse,
  ProviderMachineryDetail,
  ProviderBookingHistoryItem,
} from "@/types/machinery-detail";

export const machineryDetailService = {
  getProfile: async (id: string): Promise<ProviderProfileResponse> => {
    const res = await api.get(`/admin/machinery-providers/${id}/profile`);
    return res.data;
  },

  getMachinery: async (id: string): Promise<{ data: ProviderMachineryDetail[] }> => {
    const res = await api.get(`/admin/machinery-providers/${id}/machinery`);
    return res.data;
  },

  getBookings: async (id: string): Promise<{ data: ProviderBookingHistoryItem[] }> => {
    const res = await api.get(`/admin/machinery-providers/${id}/bookings`);
    return res.data;
  },
};
