import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { moldService, MoldListResponse } from "../services/moldService";
import { MoldDto, MoldFilters, MoldFormData } from "../types/mold";

export const useMoldList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<MoldFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<MoldListResponse, Error>({
    queryKey: ["molds", page, limit, filters],
    queryFn: () => moldService.getMolds(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: MoldFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    refetch();
  };

  return {
    data,
    loading,
    error: error?.message,
    page,
    limit,
    filters,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh,
  };
};

export const useMoldById = (id?: number) => {
  return useQuery<MoldDto | null, Error>({
    queryKey: ["mold", id],
    queryFn: () => (id ? moldService.getMoldById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateMold = () => {
  const queryClient = useQueryClient();

  return useMutation<MoldDto, Error, MoldFormData>({
    mutationFn: async (data: MoldFormData) => {
      const { moldId, ...moldData } = data;
      return moldService.addMold(moldData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["molds"] });
    },
  });
};

export const useUpdateMold = () => {
  const queryClient = useQueryClient();

  return useMutation<MoldDto | null, Error, { id: number; data: MoldFormData }>({
    mutationFn: async ({ id, data }) => {
      const { moldId, ...moldData } = data;
      return moldService.updateMold(id, moldData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["molds"] });
      queryClient.invalidateQueries({ queryKey: ["mold", id] });
    },
  });
};

export const useDeleteMold = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: moldService.deleteMold,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["molds"] });
    },
  });
};
