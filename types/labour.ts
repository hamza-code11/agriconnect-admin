// src/types/labour.ts
export type Labour = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type GetLaboursResponse = {
  data: Labour[];
  current_page: number;
  last_page: number;
  total: number;
  active_count: number;
  suspended_count: number;
};

export type GetLaboursParams = {
  page?: number;
  per_page?: number;
  search?: string;
  availability?: "active" | "suspended";
};
