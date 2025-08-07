import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { reasonService, ReasonListResponse } from "../services/reasonService";
import { ReasonDto, ReasonFilters, ReasonFormData } from "../types/reason";

export const useReasonList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<ReasonFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<ReasonListResponse, Error>({
    queryKey: ["reasons", page, limit, filters],
    queryFn: () => reasonService.getReasons(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: ReasonFilters) => {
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

export const useReasonById = (id?: number) => {
  return useQuery<ReasonDto | null, Error>({
    queryKey: ["reason", id],
    queryFn: () => (id ? reasonService.getReasonByDetails(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateReason = () => {
  const queryClient = useQueryClient();

  return useMutation<ReasonDto, Error, ReasonFormData>({
    mutationFn: async (data: ReasonFormData) => {
      const { reasonId, ...reasonData } = data;
      return reasonService.addReason(reasonData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reasons"] });
    },
  });
};

export const useUpdateReason = () => {
  const queryClient = useQueryClient();

  return useMutation<ReasonDto | null, Error, { id: number; data: ReasonFormData }>({
    mutationFn: async ({ id, data }) => {
      const { reasonId, ...reasonData } = data;
      return reasonService.updateReason(id, reasonData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["reasons"] });
      queryClient.invalidateQueries({ queryKey: ["reason", id] });
    },
  });
};

export const useDeleteReason = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: reasonService.deleteReason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reasons"] });
    },
  });
};
