// src/services/user.service.ts
import { api } from "@/lib/api";
import type { GetUsersParams, GetUsersResponse } from "@/types/user";

export const userService = {
  // Get paginated users list
  getUsers: async (params: GetUsersParams): Promise<GetUsersResponse> => {
    const response = await api.get("/admin/users", { params });
    return response.data;
  },

  // Delete a user
  deleteUser: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Toggle user status (Suspend/Activate)
  toggleUserStatus: async (id: string): Promise<{ message: string; isActive: boolean }> => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },
  // Toggle user status (active/rejected)
  updateUserStatus: async (id: string, status: "approved" | "rejected"): Promise<{ message: string; status: string }> => {
    const response = await api.patch(`/admin/users/${id}/status`, { status });
    return response.data;
  },
};

