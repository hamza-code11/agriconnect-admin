// src/hooks/useDashboardStats.ts
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { useToast } from "@/context/ToastContext";

export function useDashboardStats() {
  const { showToast } = useToast();

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: dashboardService.getStats,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (error) {
      const err = error as { response?: { data?: { message?: string } } };
      showToast(err.response?.data?.message || "Failed to load stats.", "error");
    }
  }, [error, showToast]);

  return { stats: data ?? null, isLoading };
}