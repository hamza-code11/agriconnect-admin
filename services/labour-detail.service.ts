// src/services/labour-detail.service.ts
import { api } from "@/lib/api";
import type { LabourProfileResponse, LabourApplication } from "@/types/labour-detail";

export const labourDetailService = {
  getProfile: async (id: string): Promise<LabourProfileResponse> => {
    const res = await api.get(`/admin/labours/${id}/profile`);
    return res.data;
  },

  getApplications: async (id: string): Promise<{ data: LabourApplication[] }> => {
    const res = await api.get(`/admin/labours/${id}/applications`);
    return res.data;
  },
};
