// src/types/farmer.ts
export type Farmer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type GetFarmersResponse = {
  data: Farmer[];
  current_page: number;
  last_page: number;
  total: number;
  active_count: number;
  suspended_count: number;
};

export type GetFarmersParams = {
  page?: number;
  per_page?: number;
  search?: string;
  availability?: "active" | "suspended";
};
