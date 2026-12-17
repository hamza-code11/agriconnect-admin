// src/hooks/useFarmerDetail.ts
import { useQuery } from "@tanstack/react-query";
import { farmerDetailService } from "@/services/farmer-detail.service";

export function useFarmerProfile(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["farmer-profile", id],
    queryFn: () => farmerDetailService.getProfile(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { profile: data?.data ?? null, isLoading, error, refetch };
}

export function useFarmerCrops(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["farmer-crops", id],
    queryFn: () => farmerDetailService.getCrops(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { crops: data?.data ?? [], isLoading, error, refetch };
}

export function useFarmerSellCrops(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["farmer-sell-crops", id],
    queryFn: () => farmerDetailService.getSellCrops(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { listings: data?.data ?? [], isLoading, error, refetch };
}

export function useFarmerLabourRequests(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["farmer-labour-requests", id],
    queryFn: () => farmerDetailService.getLabourRequests(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { requests: data?.data ?? [], isLoading, error, refetch };
}

export function useFarmerMachineryBookings(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["farmer-machinery-bookings", id],
    queryFn: () => farmerDetailService.getMachineryBookings(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { bookings: data?.data ?? [], isLoading, error, refetch };
}
