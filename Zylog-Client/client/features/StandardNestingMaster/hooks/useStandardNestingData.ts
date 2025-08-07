import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { standardNestingService, StandardNestingListResponse } from "../services/standardNestingService";
import { StandardNestingDto, StandardNestingFilters, StandardNestingFormData } from "../types/standardNesting";

export const useStandardNestingList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<StandardNestingFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<StandardNestingListResponse, Error>({
    queryKey: ["standardNestings", page, limit, filters],
    queryFn: () => standardNestingService.getStandardNestings(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: StandardNestingFilters) => {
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

export const useStandardNestingById = (id?: number) => {
  return useQuery<StandardNestingDto | null, Error>({
    queryKey: ["standardNesting", id],
    queryFn: () => (id ? standardNestingService.getStandardNestingById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateStandardNesting = () => {
  const queryClient = useQueryClient();

  return useMutation<StandardNestingDto, Error, StandardNestingFormData>({
    mutationFn: async (data: StandardNestingFormData) => {
      const { nestingId, ...standardNestingData } = data;
      return standardNestingService.addStandardNesting(standardNestingData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["standardNestings"] });
    },
  });
};

export const useUpdateStandardNesting = () => {
  const queryClient = useQueryClient();

  return useMutation<StandardNestingDto | null, Error, { id: number; data: StandardNestingFormData }>({
    mutationFn: async ({ id, data }) => {
      const { nestingId, ...standardNestingData } = data;
      return standardNestingService.updateStandardNesting(id, standardNestingData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["standardNestings"] });
      queryClient.invalidateQueries({ queryKey: ["standardNesting", id] });
    },
  });
};

export const useDeleteStandardNesting = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: standardNestingService.deleteStandardNesting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["standardNestings"] });
    },
  });
};
