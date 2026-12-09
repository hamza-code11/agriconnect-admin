// src/types/user.ts

export type UserRole = "Farmer" | "Buyer" | "Labour" | "Machinery" | "Admin";
export type UserRoleFilter = "All" | UserRole;

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string | null;
  isActive: boolean;
  joinedDate: string;
};

export type GetUsersResponse = {
  data: User[];
  current_page: number;
  last_page: number;
  total: number;
  active_count: number;
  suspended_count: number;
};

export type GetUsersParams = {
  page?: number;
  per_page?: number;
  search?: string;
  role?: string;
  status?: "active" | "suspended";
};
