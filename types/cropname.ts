// src/types/cropname.ts
export type Cropname = {
  id: string;
  name: string;
};

export type GetCropsResponse = {
  data: Cropname[];
  current_page: number;
  last_page: number;
  total: number;
};

export type GetCropsParams = {
  page?: number;
  per_page?: number;
  search?: string;
};