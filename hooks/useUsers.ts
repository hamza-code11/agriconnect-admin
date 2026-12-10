// src/hooks/useUsers.ts
import { useState, useCallback, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { useToast } from "@/context/ToastContext";
import type { User, UserRole, UserRoleFilter } from "@/types/user";

const ITEMS_PER_PAGE = 5;

const ROLE_MAP: Record<string, UserRole> = {
  farmer: "Farmer",
  buyer: "Buyer",
  labourer: "Labour",
  machinery_provider: "Machinery",
  admin: "Admin",
};

export function useUsers() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"pending" | "approved" | "rejected">("approved"); 
  const [availabilityTab, setAvailabilityTab] = useState<"active" | "suspended" | "all">("all");
  const [roleFilter, setRoleFilter] = useState<UserRoleFilter>("All");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["users", { currentPage, searchQuery, roleFilter, activeTab, availabilityTab }],
    queryFn: () =>
      userService.getUsers({
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
        search: searchQuery,
        role: roleFilter === "All" ? undefined : roleFilter,
        status: activeTab,
        availability: availabilityTab === "all" ? undefined : availabilityTab,
      }),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });

  const updateAvailability = useCallback((tab: "active" | "suspended" | "all") => {
    setAvailabilityTab(tab);
    setCurrentPage(1);
  }, []);

  useEffect(() => {
    if (error) {
      const err = error as { response?: { data?: { message?: string } } };
      showToast(err.response?.data?.message || "Failed to load users.", "error");
    }
  }, [error, showToast]);

  const users: User[] = useMemo(
    () =>
      (data?.data ?? []).map((u: any) => ({
        ...u,
        role: ROLE_MAP[u.role] ?? "Farmer",
      })),
    [data]
  );

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (id: string) => userService.deleteUser(id),
    onSuccess: () => {
      showToast("User deleted successfully!", "success");
      if (users.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to delete user.", "error"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => userService.toggleUserStatus(id),
    onSuccess: (res) => {
      showToast(res.message || "Status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update status.", "error"),
  });

  const approvalMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "approved" | "rejected" }) => 
      userService.updateUserStatus(id, status),
    onSuccess: (res) => {
      showToast(res.message || "User status updated successfully.", "success");
      invalidateAll();
    },
    onError: (error: any) =>
      showToast(error.response?.data?.message || "Failed to update user status.", "error"),
  });

  const handleDelete = (user: User) => {
    if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) return;
    deleteMutation.mutate(user.id);
  };

  const handleToggleStatus = (user: User) => toggleMutation.mutate(user.id);
  
  const handleApproval = (user: User, status: "approved" | "rejected") => {
    approvalMutation.mutate({ id: user.id, status });
  };

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const updateRole = useCallback((role: UserRoleFilter) => {
    setRoleFilter(role);
    setCurrentPage(1);
  }, []);

  const updateTab = useCallback((tab: "pending" | "approved" | "rejected") => {
    setActiveTab(tab);
    setCurrentPage(1);
  }, []);

  return {
    users,
    isLoading,
    isFetching,
    isActionLoading: deleteMutation.isPending || toggleMutation.isPending || approvalMutation.isPending,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    
    pendingCount: data?.pending_count ?? 0,
    approvedCount: data?.approved_count ?? 0,
    rejectedCount: data?.rejected_count ?? 0,

    availabilityTab,
    updateAvailability,
    activeCount: data?.active_count ?? 0,
    suspendedCount: data?.suspended_count ?? 0,
    
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    activeTab,
    updateTab,
    roleFilter,
    updateRole,
    handleDelete,
    handleToggleStatus,
    handleApproval,
  };
}
