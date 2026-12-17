// src/types/labour-detail.ts
export type LabourBasic = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type LabourProfileInfo = {
  skills: string[];
  about: string | null;
  location: string | null;
  work_start_time: string | null;
  work_end_time: string | null;
  price_amount: string | null;
  price_type: "per_day" | "per_hour" | null;
};

export type LabourCounts = {
  total_applications: number;
  pending: number;
  accepted: number;
  rejected: number;
  apply_count: number;
  offer_count: number;
};

export type LabourProfileResponse = {
  data: {
    labour: LabourBasic;
    profile: LabourProfileInfo | null;
    counts: LabourCounts;
  };
};

export type LabourApplication = {
  id: number;
  type: "apply" | "offer";
  offered_amount: string | null;
  message: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
  hire_request: {
    id: number;
    title: string;
    description: string;
    skills: string[];
    start_date: string;
    end_date: string | null;
    work_start_time: string;
    work_end_time: string;
    budget_amount: string;
    payment_type: "fixed" | "per_day" | "per_hour";
    status: "open" | "closed" | "completed" | "cancelled";
    accept_offers: boolean;
    location: string | null;
    created_at: string;
  };
  farmer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
  };
};
