// src/hooks/useFarmers.ts
import { useState, useCallback, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { farmerService } from "@/services/farmer.service";
import { useToast } from "@/context/ToastContext";
import type { Farmer } from "@/types/farmer";

const ITEMS_PER_PAGE = 5;

export function useFarmers() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityTab, setAvailabilityTab] = useState<"active" | "suspended">("active");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["farmers", { currentPage, searchQuery, availabilityTab }],
    queryFn: () =>
      farmerService.getFarmers({
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
        search: searchQuery,
        availability: availabilityTab,
      }),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });

  useEffect(() => {
    if (error) {
      const err = error as { response?: { data?: { message?: string } } };
      showToast(err.response?.data?.message || "Failed to load farmers.", "error");
    }
  }, [error, showToast]);

  const farmers: Farmer[] = useMemo(() => data?.data ?? [], [data]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["farmers"] });
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => farmerService.deleteFarmer(id),
    onSuccess: () => {
      showToast("Farmer deleted successfully!", "success");
      if (farmers.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to delete farmer.", "error"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => farmerService.toggleFarmerStatus(id),
    onSuccess: (res) => {
      showToast(res.message || "Status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update status.", "error"),
  });

  const handleDelete = (farmer: Farmer) => {
    if (!window.confirm(`Are you sure you want to delete ${farmer.name}?`)) return;
    deleteMutation.mutate(farmer.id);
  };

  const handleToggleStatus = (farmer: Farmer) => toggleMutation.mutate(farmer.id);

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const updateAvailability = useCallback((tab: "active" | "suspended") => {
    setAvailabilityTab(tab);
    setCurrentPage(1);
  }, []);

  return {
    farmers,
    isLoading,
    isFetching,
    isActionLoading: deleteMutation.isPending || toggleMutation.isPending,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    activeCount: data?.active_count ?? 0,
    suspendedCount: data?.suspended_count ?? 0,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    availabilityTab,
    updateAvailability,
    handleDelete,
    handleToggleStatus,
  };
}
