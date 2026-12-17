// src/types/farmer-detail.ts
export type FarmerBasic = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type FarmerCounts = {
  crops: number;
  listings: number;
  labour: number;
  machinery: number;
};

export type FarmerProfileResponse = {
  data: {
    farmer: FarmerBasic;
    counts: FarmerCounts;
  };
};

// Crops
export type FarmerCropTask = {
  id: number;
  title: string;
  type: "one_time" | "regular";
  task_time: string;
  due_date: string | null;
  start_date: string | null;
  end_date: string | null;
  is_completed: boolean;
  created_at: string;
};

export type FarmerCropItem = {
  id: number;
  name: string;
  crop_type: string;
  image: string | null;
  sowing_date: string | null;
  expected_harvest_date: string | null;
  status: "pending" | "processing" | "completed";
  created_at: string;
  tasks_count: number;
  tasks_completed: number;
  tasks: FarmerCropTask[];
};

// Sell Crops with offers
export type OfferBuyer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
};

export type SellCropOfferDetail = {
  id: number;
  type: "purchase" | "offer";
  requested_quantity: string;
  offered_price: string;
  message: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
  buyer: OfferBuyer;
};

export type FarmerSellCropDetail = {
  id: number;
  crop_name: string;
  crop_type: string;
  quantity: string;
  expected_price: string;
  image: string | null;
  negotiable: boolean;
  status: "open" | "closed" | "sold";
  created_at: string;
  updated_at: string;
  total_offers: number;
  purchase_count: number;
  negotiation_count: number;
  pending_count: number;
  accepted_count: number;
  rejected_count: number;
  offers: SellCropOfferDetail[];
};

// Labour
export type LabourProfileInfo = {
  skills: string[];
  about: string | null;
  location: string | null;
  work_start_time: string | null;
  work_end_time: string | null;
  price_amount: string | null;
  price_type: "per_day" | "per_hour" | null;
};

export type JobApplicationDetail = {
  id: number;
  type: "apply" | "offer";
  offered_amount: string | null;
  message: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
  labour: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
    profile: LabourProfileInfo | null;
  };
};

export type FarmerLabourRequest = {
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
  updated_at: string;

  // Stats
  total_applications: number;
  apply_count: number;
  offer_count: number;
  pending_count: number;
  accepted_count: number;
  rejected_count: number;

  // Applications detail
  applications: JobApplicationDetail[];
};


// Machinery
export type FarmerMachineryBooking = {
  id: number;
  machinery: {
    id: number;
    name: string;
    image: string | null;
    location: string;
    price_per_day: string;
    created_at: string | null;
  };
  provider: {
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