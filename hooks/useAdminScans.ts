// src/hooks/useAdminScans.ts
import { useState, useCallback } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { adminScanService } from "@/services/admin-scan.service";
import { useToast } from "@/context/ToastContext";
import type { AdminScan } from "@/types/admin-scan";

const ITEMS_PER_PAGE = 5;

export function useAdminScans() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [
      "admin-scans",
      { currentPage, searchQuery, roleFilter, statusFilter, severityFilter },
    ],
    queryFn: () =>
      adminScanService.getScans({
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
        search: searchQuery || undefined,
        role: roleFilter === "all" ? undefined : roleFilter,
        status: statusFilter === "all" ? undefined : statusFilter,
        severity: severityFilter === "all" ? undefined : severityFilter,
      }),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminScanService.deleteScan(id),
    onSuccess: () => {
      showToast("Scan deleted successfully!", "success");
      queryClient.invalidateQueries({ queryKey: ["admin-scans"] });
    },
    onError: (err: any) =>
      showToast(err.response?.data?.message || "Failed to delete.", "error"),
  });

  const handleDelete = (scan: AdminScan) => {
    if (!window.confirm(`Delete scan of "${scan.user.name}"?`)) return;
    deleteMutation.mutate(String(scan.id));
  };

  const updateSearch = useCallback((q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  }, []);

  const updateRoleFilter = useCallback((r: string) => {
    setRoleFilter(r);
    setCurrentPage(1);
  }, []);

  const updateStatusFilter = useCallback((s: string) => {
    setStatusFilter(s);
    setCurrentPage(1);
  }, []);

  const updateSeverityFilter = useCallback((s: string) => {
    setSeverityFilter(s);
    setCurrentPage(1);
  }, []);

  return {
    scans: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    summary: data?.summary ?? { total_scans: 0, healthy_scans: 0, disease_scans: 0 },
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    roleFilter,
    updateRoleFilter,
    statusFilter,
    updateStatusFilter,
    severityFilter,
    updateSeverityFilter,
    handleDelete,
    isDeleting: deleteMutation.isPending,
  };
}

export function useAdminScanDetail(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["admin-scan", id],
    queryFn: () => adminScanService.getScan(id),
    enabled: !!id,
    staleTime: 30 * 1000,
  });

  return {
    scan: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}
