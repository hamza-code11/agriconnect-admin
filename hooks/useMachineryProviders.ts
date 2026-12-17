// src/hooks/useMachineryProviders.ts
import { useState, useCallback, useEffect, useMemo } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { machineryService } from "@/services/machinery.service";
import { useToast } from "@/context/ToastContext";
import type { MachineryProvider } from "@/types/machinery";

const ITEMS_PER_PAGE = 5;

export function useMachineryProviders() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityTab, setAvailabilityTab] = useState<"active" | "suspended">("active");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["machinery-providers", { currentPage, searchQuery, availabilityTab }],
    queryFn: () =>
      machineryService.getProviders({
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
      showToast(err.response?.data?.message || "Failed to load machinery providers.", "error");
    }
  }, [error, showToast]);

  const providers: MachineryProvider[] = useMemo(() => data?.data ?? [], [data]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["machinery-providers"] });
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => machineryService.deleteProvider(id),
    onSuccess: () => {
      showToast("Machinery provider deleted successfully!", "success");
      if (providers.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to delete provider.", "error"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => machineryService.toggleProviderStatus(id),
    onSuccess: (res) => {
      showToast(res.message || "Status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update status.", "error"),
  });

  const handleDelete = (provider: MachineryProvider) => {
    if (!window.confirm(`Are you sure you want to delete ${provider.name}?`)) return;
    deleteMutation.mutate(provider.id);
  };

  const handleToggleStatus = (provider: MachineryProvider) =>
    toggleMutation.mutate(provider.id);

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const updateAvailability = useCallback((tab: "active" | "suspended") => {
    setAvailabilityTab(tab);
    setCurrentPage(1);
  }, []);

  return {
    providers,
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
