// src/hooks/useLabourDetail.ts
import { useQuery } from "@tanstack/react-query";
import { labourDetailService } from "@/services/labour-detail.service";

export function useLabourProfile(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["labour-profile", id],
    queryFn: () => labourDetailService.getProfile(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { profile: data?.data ?? null, isLoading, error, refetch };
}

export function useLabourApplications(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["labour-applications", id],
    queryFn: () => labourDetailService.getApplications(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { applications: data?.data ?? [], isLoading, error, refetch };
}
