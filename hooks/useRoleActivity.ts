// src/hooks/useRoleActivity.ts
import { useQuery } from "@tanstack/react-query";
import { roleActivityService } from "@/services/role-activity.service";

export function useRoleActivity(
  filter: string,
  startDate?: string,
  endDate?: string
) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["role-activity", filter, startDate, endDate],
    queryFn: () =>
      roleActivityService.getRoleActivity({
        filter,
        ...(filter === "custom" && startDate && endDate
          ? { start_date: startDate, end_date: endDate }
          : {}),
      }),
    staleTime: 60 * 1000,
  });
  return {
    activity: data?.data ?? null,
    period: data?.period ?? null,
    isLoading,
    error,
    refetch,
  };
}
