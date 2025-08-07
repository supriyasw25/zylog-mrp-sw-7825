import { useState, useEffect, useCallback } from "react";
import { PackingConsumableDto, PackingConsumableFormData, PackingConsumableListResponse, PackingConsumableFilters } from "../types/packingConsumable";
import { packingConsumableService } from "../services/packingConsumableService";

export const usePackingConsumableList = () => {
  const [data, setData] = useState<PackingConsumableListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<PackingConsumableFilters>({});

  const fetchPackingConsumables = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await packingConsumableService.getPackingConsumables(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch packing consumables",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchPackingConsumables();
  }, [fetchPackingConsumables]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: PackingConsumableFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchPackingConsumables();
  };

  return {
    data,
    loading,
    error,
    page,
    limit,
    filters,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh,
  };
};

export const usePackingConsumable = (id?: number) => {
  const [packingConsumable, setPackingConsumable] = useState<PackingConsumableDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchPackingConsumable = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await packingConsumableService.getPackingConsumableById(id);
        setPackingConsumable(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch packing consumable",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackingConsumable();
  }, [id]);

  return { packingConsumable, loading, error };
};

export const usePackingConsumableMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPackingConsumable = async (
    packingConsumableData: Omit<PackingConsumableDto, "consumbleId">,
  ): Promise<PackingConsumableDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await packingConsumableService.addPackingConsumable(packingConsumableData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add packing consumable");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updatePackingConsumable = async (
    id: number,
    packingConsumableData: Partial<PackingConsumableDto>,
  ): Promise<PackingConsumableDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await packingConsumableService.updatePackingConsumable(id, packingConsumableData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update packing consumable");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deletePackingConsumable = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await packingConsumableService.deletePackingConsumable(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete packing consumable");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addPackingConsumable,
    updatePackingConsumable,
    deletePackingConsumable,
    loading,
    error,
  };
};
