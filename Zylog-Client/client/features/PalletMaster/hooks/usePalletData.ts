import { useState, useEffect, useCallback } from "react";
import { PalletDto, PalletFormData, PalletListResponse, PalletFilters } from "../types/pallet";
import { palletService } from "../services/palletService";

export const usePalletList = () => {
  const [data, setData] = useState<PalletListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<PalletFilters>({});

  const fetchPallets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await palletService.getPallets(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch pallets",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchPallets();
  }, [fetchPallets]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: PalletFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchPallets();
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

export const usePallet = (id?: number) => {
  const [pallet, setPallet] = useState<PalletDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchPallet = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await palletService.getPalletById(id);
        setPallet(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch pallet",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPallet();
  }, [id]);

  return { pallet, loading, error };
};

export const usePalletMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPallet = async (
    palletData: Omit<PalletDto, "palletId">,
  ): Promise<PalletDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await palletService.addPallet(palletData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add pallet");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updatePallet = async (
    id: number,
    palletData: Partial<PalletDto>,
  ): Promise<PalletDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await palletService.updatePallet(id, palletData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update pallet");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deletePallet = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await palletService.deletePallet(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete pallet");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addPallet,
    updatePallet,
    deletePallet,
    loading,
    error,
  };
};
