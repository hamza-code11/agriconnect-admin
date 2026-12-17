// src/hooks/useCropsname.ts
import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { cropnameService } from "@/services/cropname.service";
import { useToast } from "@/context/ToastContext";
import type { Cropname } from "@/types/cropname";

const ITEMS_PER_PAGE = 10;

export function useCrops() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["crops", { currentPage, searchQuery }],
    queryFn: () => 
      cropnameService.getCrops({
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
        search: searchQuery,
      }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });

  const addMutation = useMutation({
    mutationFn: (name: string) => cropnameService.addCrop(name),
    onSuccess: (res) => {
      showToast(res.message || "Crop added successfully!", "success");
      queryClient.invalidateQueries({ queryKey: ["crops"] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to add crop.", "error");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => cropnameService.updateCrop(id, name),
    onSuccess: (res) => {
      showToast(res.message || "Crop updated successfully!", "success");
      queryClient.invalidateQueries({ queryKey: ["crops"] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to update crop.", "error");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => cropnameService.deleteCrop(id),
    onSuccess: (res) => {
      showToast(res.message || "Crop deleted successfully!", "success");
      // Agar aakhri item delete hua hai toh pichle page par jayein
      if (data?.data.length === 1 && currentPage > 1) {
        setCurrentPage((p) => p - 1);
      } else {
        queryClient.invalidateQueries({ queryKey: ["crops"] });
      }
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to delete crop.", "error");
    },
  });

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  return {
    crops: data?.data ?? [],
    isLoading,
    isFetching,
    isActionLoading: addMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    addCrop: (name: string) => addMutation.mutate(name),
    updateCrop: (id: string, name: string) => updateMutation.mutate({ id, name }),
    deleteCrop: (id: string) => deleteMutation.mutate(id),
  };
}

