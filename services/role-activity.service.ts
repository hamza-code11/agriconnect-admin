// src/services/role-activity.service.ts
import { api } from "@/lib/api";
import type { RoleActivityResponse } from "@/types/role-activity";

export const roleActivityService = {
  getRoleActivity: async (params: {
    filter: string;
    start_date?: string;
    end_date?: string;
  }): Promise<RoleActivityResponse> => {
    const res = await api.get("/admin/role-activity", { params });
    return res.data;
  },
};
