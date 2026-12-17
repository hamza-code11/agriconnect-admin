// src/types/role-activity.ts
export type RoleActivityBreakdown = {
  crops?: number;
  tasks?: number;
  sell_crops?: number;
  labour_requests?: number;
  machinery_bookings?: number;
  offers_purchases?: number;
  applications?: number;
  machinery_listings?: number;
  bookings_received?: number;
};

export type RoleActivityItem = {
  total: number;
  breakdown: RoleActivityBreakdown;
};

export type RoleActivityResponse = {
  data: {
    farmer: RoleActivityItem;
    buyer: RoleActivityItem;
    labour: RoleActivityItem;
    machinery_provider: RoleActivityItem;
  };
  period: {
    filter: string;
    start_date: string;
    end_date: string;
  };
};
