// src/types/buyer-detail.ts
export type BuyerBasic = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isActive: boolean;
  status: "pending" | "approved" | "rejected";
  joinedDate: string;
};

export type BuyerCounts = {
  total_offers: number;
  pending: number;
  accepted: number;
  rejected: number;
  purchase_count: number;
  negotiation_count: number;
};

export type BuyerProfileResponse = {
  data: {
    buyer: BuyerBasic;
    counts: BuyerCounts;
  };
};

export type BuyerOffer = {
  id: number;
  type: "purchase" | "offer";
  requested_quantity: string;
  offered_price: string;
  message: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
  sell_crop: {
    id: number;
    crop_name: string;
    crop_type: string;
    quantity: string;
    expected_price: string;
    image: string | null;
    status: "open" | "closed" | "sold";
    negotiable: boolean;
  };
  farmer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
  };
};
