// src/types/machinery.ts
export type MachineryProvider = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type GetMachineryProvidersResponse = {
  data: MachineryProvider[];
  current_page: number;
  last_page: number;
  total: number;
  active_count: number;
  suspended_count: number;
};

export type GetMachineryProvidersParams = {
  page?: number;
  per_page?: number;
  search?: string;
  availability?: "active" | "suspended";
};
