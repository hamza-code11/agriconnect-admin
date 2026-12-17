// src/hooks/useLabours.ts
import { useState, useCallback, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { labourService } from "@/services/labour.service";
import { useToast } from "@/context/ToastContext";
import type { Labour } from "@/types/labour";

const ITEMS_PER_PAGE = 5;

export function useLabours() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityTab, setAvailabilityTab] = useState<"active" | "suspended">("active");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["labours", { currentPage, searchQuery, availabilityTab }],
    queryFn: () =>
      labourService.getLabours({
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
      showToast(err.response?.data?.message || "Failed to load labours.", "error");
    }
  }, [error, showToast]);

  const labours: Labour[] = useMemo(() => data?.data ?? [], [data]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["labours"] });
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => labourService.deleteLabour(id),
    onSuccess: () => {
      showToast("Labour deleted successfully!", "success");
      if (labours.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to delete labour.", "error"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => labourService.toggleLabourStatus(id),
    onSuccess: (res) => {
      showToast(res.message || "Status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update status.", "error"),
  });

  const handleDelete = (labour: Labour) => {
    if (!window.confirm(`Are you sure you want to delete ${labour.name}?`)) return;
    deleteMutation.mutate(labour.id);
  };

  const handleToggleStatus = (labour: Labour) => toggleMutation.mutate(labour.id);

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const updateAvailability = useCallback((tab: "active" | "suspended") => {
    setAvailabilityTab(tab);
    setCurrentPage(1);
  }, []);

  return {
    labours,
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
