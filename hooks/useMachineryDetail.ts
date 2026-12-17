// src/hooks/useMachineryDetail.ts
import { useQuery } from "@tanstack/react-query";
import { machineryDetailService } from "@/services/machinery-detail.service";

export function useMachineryProviderProfile(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["machinery-provider-profile", id],
    queryFn: () => machineryDetailService.getProfile(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { profile: data?.data ?? null, isLoading, error, refetch };
}

export function useMachineryProviderMachinery(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["machinery-provider-machinery", id],
    queryFn: () => machineryDetailService.getMachinery(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { machineries: data?.data ?? [], isLoading, error, refetch };
}

export function useMachineryProviderBookings(id: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["machinery-provider-bookings", id],
    queryFn: () => machineryDetailService.getBookings(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
  return { bookings: data?.data ?? [], isLoading, error, refetch };
}
