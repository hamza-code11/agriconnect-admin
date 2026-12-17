// src/hooks/useBuyers.ts
import { useState, useCallback, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { buyerService } from "@/services/buyer.service";
import { useToast } from "@/context/ToastContext";
import type { Buyer } from "@/types/buyer";

const ITEMS_PER_PAGE = 5;

export function useBuyers() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityTab, setAvailabilityTab] = useState<"active" | "suspended">("active");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["buyers", { currentPage, searchQuery, availabilityTab }],
    queryFn: () =>
      buyerService.getBuyers({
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
      showToast(err.response?.data?.message || "Failed to load buyers.", "error");
    }
  }, [error, showToast]);

  const buyers: Buyer[] = useMemo(() => data?.data ?? [], [data]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["buyers"] });
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => buyerService.deleteBuyer(id),
    onSuccess: () => {
      showToast("Buyer deleted successfully!", "success");
      if (buyers.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to delete buyer.", "error"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => buyerService.toggleBuyerStatus(id),
    onSuccess: (res) => {
      showToast(res.message || "Status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update status.", "error"),
  });

  const handleDelete = (buyer: Buyer) => {
    if (!window.confirm(`Are you sure you want to delete ${buyer.name}?`)) return;
    deleteMutation.mutate(buyer.id);
  };

  const handleToggleStatus = (buyer: Buyer) => toggleMutation.mutate(buyer.id);

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const updateAvailability = useCallback((tab: "active" | "suspended") => {
    setAvailabilityTab(tab);
    setCurrentPage(1);
  }, []);

  return {
    buyers,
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
