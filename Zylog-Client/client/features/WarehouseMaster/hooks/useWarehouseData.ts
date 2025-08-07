import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { warehouseService, WarehouseListResponse } from "../services/warehouseService";
import { WarehouseDto, WarehouseFilters, WarehouseFormData } from "../types/warehouse";

export const useWarehouseList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<WarehouseFilters>({});

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery<WarehouseListResponse, Error>({
    queryKey: ["warehouses", page, limit, filters],
    queryFn: () => warehouseService.getWarehouses(page, limit, filters),
    staleTime: 30000,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: WarehouseFilters) => {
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

export const useWarehouseById = (id?: number) => {
  return useQuery<WarehouseDto | null, Error>({
    queryKey: ["warehouse", id],
    queryFn: () => (id ? warehouseService.getWarehouseById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
    staleTime: 30000,
  });
};

export const useCreateWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation<WarehouseDto, Error, WarehouseFormData>({
    mutationFn: async (data: WarehouseFormData) => {
      const { warehouseId, ...warehouseData } = data;
      return warehouseService.addWarehouse(warehouseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
    },
  });
};

export const useUpdateWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation<WarehouseDto | null, Error, { id: number; data: WarehouseFormData }>({
    mutationFn: async ({ id, data }) => {
      const { warehouseId, ...warehouseData } = data;
      return warehouseService.updateWarehouse(id, warehouseData);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
      queryClient.invalidateQueries({ queryKey: ["warehouse", id] });
    },
  });
};

export const useDeleteWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, number>({
    mutationFn: warehouseService.deleteWarehouse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
    },
  });
};
