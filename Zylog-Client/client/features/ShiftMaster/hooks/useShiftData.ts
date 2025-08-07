import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { shiftService, ShiftListResponse } from "../services/shiftService";
import { ShiftDto, ShiftFilters, ShiftFormData } from "../types/shift";

export const useShiftList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<ShiftFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<ShiftListResponse, Error>({
    queryKey: ["shifts", page, limit, filters],
    queryFn: () => shiftService.getShifts(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: ShiftFilters) => {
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

export const useShiftById = (id?: number) => {
  return useQuery<ShiftDto | null, Error>({
    queryKey: ["shift", id],
    queryFn: () => (id ? shiftService.getShiftByDetails(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateShift = () => {
  const queryClient = useQueryClient();

  return useMutation<ShiftDto, Error, ShiftFormData>({
    mutationFn: async (data: ShiftFormData) => {
      const { shiftId, ...shiftData } = data;
      return shiftService.addShift(shiftData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
  });
};

export const useUpdateShift = () => {
  const queryClient = useQueryClient();

  return useMutation<ShiftDto | null, Error, { id: number; data: ShiftFormData }>({
    mutationFn: async ({ id, data }) => {
      const { shiftId, ...shiftData } = data;
      return shiftService.updateShift(id, shiftData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
      queryClient.invalidateQueries({ queryKey: ["shift", id] });
    },
  });
};

export const useDeleteShift = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: shiftService.deleteShift,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
  });
};
