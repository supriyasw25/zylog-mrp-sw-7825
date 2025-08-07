import { useState, useEffect, useCallback } from "react";
import { DispatchLocationDto, DispatchLocationFormData } from "../types/dispatchLocation";
import {
  dispatchLocationService,
  DispatchLocationListResponse,
  DispatchLocationFilters,
} from "../services/dispatchLocationService";

export const useDispatchLocationList = () => {
  const [data, setData] = useState<DispatchLocationListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<DispatchLocationFilters>({});

  const fetchDispatchLocations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await dispatchLocationService.getDispatchLocations(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch dispatch locations",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchDispatchLocations();
  }, [fetchDispatchLocations]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: DispatchLocationFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchDispatchLocations();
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

export const useDispatchLocation = (id?: number) => {
  const [dispatchLocation, setDispatchLocation] = useState<DispatchLocationDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchDispatchLocation = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await dispatchLocationService.getDispatchLocationById(id);
        setDispatchLocation(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch dispatch location",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDispatchLocation();
  }, [id]);

  return { dispatchLocation, loading, error };
};

export const useDispatchLocationMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addDispatchLocation = async (
    dispatchLocationData: DispatchLocationFormData,
  ): Promise<DispatchLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await dispatchLocationService.addDispatchLocation(dispatchLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add dispatch location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateDispatchLocation = async (
    id: number,
    dispatchLocationData: Partial<DispatchLocationFormData>,
  ): Promise<DispatchLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await dispatchLocationService.updateDispatchLocation(id, dispatchLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update dispatch location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteDispatchLocation = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await dispatchLocationService.deleteDispatchLocation(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete dispatch location");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addDispatchLocation,
    updateDispatchLocation,
    deleteDispatchLocation,
    loading,
    error,
  };
};
