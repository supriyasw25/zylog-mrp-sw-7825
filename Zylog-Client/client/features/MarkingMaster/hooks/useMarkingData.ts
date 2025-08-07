import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { markingService, MarkingListResponse } from "../services/markingService";
import { MarkingDto, MarkingFilters, MarkingFormData } from "../types/marking";

export const useMarkingList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<MarkingFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<MarkingListResponse, Error>({
    queryKey: ["markings", page, limit, filters],
    queryFn: () => markingService.getMarkings(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: MarkingFilters) => {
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

export const useMarkingById = (id?: number) => {
  return useQuery<MarkingDto | null, Error>({
    queryKey: ["marking", id],
    queryFn: () => (id ? markingService.getMarkingById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateMarking = () => {
  const queryClient = useQueryClient();

  return useMutation<MarkingDto, Error, MarkingFormData>({
    mutationFn: async (data: MarkingFormData) => {
      const { markingId, ...markingData } = data;
      return markingService.addMarking({
        ...markingData,
        createdBy: 1, // TODO: Get from auth context
        updatedBy: 1, // TODO: Get from auth context
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["markings"] });
    },
  });
};

export const useUpdateMarking = () => {
  const queryClient = useQueryClient();

  return useMutation<MarkingDto | null, Error, { id: number; data: MarkingFormData }>({
    mutationFn: async ({ id, data }) => {
      const { markingId, ...markingData } = data;
      return markingService.updateMarking(id, {
        ...markingData,
        updatedBy: 1, // TODO: Get from auth context
      });
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["markings"] });
      queryClient.invalidateQueries({ queryKey: ["marking", id] });
    },
  });
};

export const useDeleteMarking = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: markingService.deleteMarking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["markings"] });
    },
  });
};
