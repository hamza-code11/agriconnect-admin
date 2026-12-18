// src/hooks/useReports.ts
import { useState, useCallback, useMemo } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { reportService } from "@/services/report.service";
import { useToast } from "@/context/ToastContext";
import type { ReportItem } from "@/types/report";

const ITEMS_PER_PAGE = 10;

export function useReports() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["reports", { currentPage, searchQuery, statusFilter, typeFilter }],
    queryFn: () =>
      reportService.getReports({
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
        search: searchQuery || undefined,
        status: statusFilter === "all" ? undefined : statusFilter,
        type: typeFilter === "all" ? undefined : typeFilter,
      }),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });

  const reports: ReportItem[] = useMemo(() => data?.data ?? [], [data]);

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["reports"] });
  };

  const updateMutation = useMutation({
    mutationFn: ({ id, status, admin_response }: { id: string; status: any; admin_response?: string }) =>
      reportService.updateReportStatus(id, { status, admin_response }),
    onSuccess: () => {
      showToast("Report updated successfully!", "success");
      invalidate();
    },
    onError: (err: any) =>
      showToast(err.response?.data?.message || "Failed to update.", "error"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => reportService.deleteReport(id),
    onSuccess: () => {
      showToast("Report deleted successfully!", "success");
      if (reports.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidate();
    },
    onError: (err: any) =>
      showToast(err.response?.data?.message || "Failed to delete.", "error"),
  });

  const handleDelete = (report: ReportItem) => {
    if (!window.confirm(`Delete report "${report.subject}"?`)) return;
    deleteMutation.mutate(String(report.id));
  };

  const updateSearch = useCallback((q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  }, []);

  const updateStatusFilter = useCallback((s: string) => {
    setStatusFilter(s);
    setCurrentPage(1);
  }, []);

  const updateTypeFilter = useCallback((t: string) => {
    setTypeFilter(t);
    setCurrentPage(1);
  }, []);

  return {
    reports,
    isLoading,
    isFetching,
    error,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    statusFilter,
    updateStatusFilter,
    typeFilter,
    updateTypeFilter,
    counts: {
      pending: data?.pending_count ?? 0,
      reviewing: data?.reviewing_count ?? 0,
      resolved: data?.resolved_count ?? 0,
      rejected: data?.rejected_count ?? 0,
    },
    typeCounts: {
      app_issue: data?.app_issue_count ?? 0,
      user_issue: data?.user_issue_count ?? 0,
      admin_issue: data?.admin_issue_count ?? 0,
      other: data?.other_count ?? 0,
    },
    handleDelete,
    updateStatus: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    isActionLoading: deleteMutation.isPending || updateMutation.isPending,
  };
}

export function useReportDetail(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["report-detail", id],
    queryFn: () => reportService.getReport(id),
    enabled: !!id,
    staleTime: 30 * 1000,
  });
  return { report: data?.data ?? null, isLoading, error, refetch };
}
