// src/services/buyer-detail.service.ts
import { api } from "@/lib/api";
import type { BuyerProfileResponse, BuyerOffer } from "@/types/buyer-detail";

export const buyerDetailService = {
  getProfile: async (id: string): Promise<BuyerProfileResponse> => {
    const res = await api.get(`/admin/buyers/${id}/profile`);
    return res.data;
  },

  getOffers: async (id: string): Promise<{ data: BuyerOffer[] }> => {
    const res = await api.get(`/admin/buyers/${id}/offers`);
    return res.data;
  },
};
