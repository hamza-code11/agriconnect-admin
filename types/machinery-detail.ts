// src/types/machinery-detail.ts
export type ProviderBasic = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type ProviderCounts = {
  total_machinery: number;
  total_bookings: number;
  booked: number;
  completed: number;
  cancelled: number;
};

export type ProviderProfileResponse = {
  data: {
    provider: ProviderBasic;
    counts: ProviderCounts;
  };
};

export type MachineryBookingDetail = {
  id: number;
  farmer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
  };
  start_date: string;
  end_date: string;
  total_days: number;
  price_per_day: string;
  total_amount: string;
  status: "booked" | "completed" | "cancelled";
  booking_code: string;
  created_at: string;
  updated_at: string;
};

export type ProviderMachineryDetail = {
  id: number;
  name: string;
  price_per_day: string;
  location: string;
  image: string | null;
  status: "available" | "booked";
  booked_days: number;
  booked_until: string | null;
  created_at: string;
  updated_at: string;
  total_bookings: number;
  booked_count: number;
  completed_count: number;
  cancelled_count: number;
  total_revenue: string;
  bookings: MachineryBookingDetail[];
};

export type ProviderBookingHistoryItem = {
  id: number;
  machinery: {
    id: number;
    name: string;
    image: string | null;
    location: string;
  };
  farmer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
  };
  start_date: string;
  end_date: string;
  total_days: number;
  price_per_day: string;
  total_amount: string;
  status: "booked" | "completed" | "cancelled";
  booking_code: string;
  created_at: string;
  updated_at: string;
};
