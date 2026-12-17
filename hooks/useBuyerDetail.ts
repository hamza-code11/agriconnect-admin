// src/hooks/useBuyerDetail.ts
import { useQuery } from "@tanstack/react-query";
import { buyerDetailService } from "@/services/buyer-detail.service";

export function useBuyerProfile(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["buyer-profile", id],
    queryFn: () => buyerDetailService.getProfile(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { profile: data?.data ?? null, isLoading, error, refetch };
}

export function useBuyerOffers(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["buyer-offers", id],
    queryFn: () => buyerDetailService.getOffers(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { offers: data?.data ?? [], isLoading, error, refetch };
}
