import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { machineService, MachineListResponse } from "../services/machineService";
import { MachineDto, MachineFilters, MachineFormData } from "../types/machine";

export const useMachineList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<MachineFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<MachineListResponse, Error>({
    queryKey: ["machines", page, limit, filters],
    queryFn: () => machineService.getMachines(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: MachineFilters) => {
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

export const useMachineById = (id?: number) => {
  return useQuery<MachineDto | null, Error>({
    queryKey: ["machine", id],
    queryFn: () => (id ? machineService.getMachineById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateMachine = () => {
  const queryClient = useQueryClient();

  return useMutation<MachineDto, Error, MachineFormData>({
    mutationFn: async (data: MachineFormData) => {
      const { machineId, ...machineData } = data;
      return machineService.addMachine(machineData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["machines"] });
    },
  });
};

export const useUpdateMachine = () => {
  const queryClient = useQueryClient();

  return useMutation<MachineDto | null, Error, { id: number; data: MachineFormData }>({
    mutationFn: async ({ id, data }) => {
      const { machineId, ...machineData } = data;
      return machineService.updateMachine(id, machineData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["machines"] });
      queryClient.invalidateQueries({ queryKey: ["machine", id] });
    },
  });
};

export const useDeleteMachine = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: machineService.deleteMachine,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["machines"] });
    },
  });
};
