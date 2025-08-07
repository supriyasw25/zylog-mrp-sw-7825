import { useState, useEffect, useCallback } from "react";
import { BOMDto, BOMFormData, ItemDropdownItem } from "../types/bom";
import {
  bomService,
  BOMListResponse,
  BOMFilters,
} from "../services/bomService";

export const useBOMList = () => {
  const [data, setData] = useState<BOMListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<BOMFilters>({});

  const fetchBOMs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await bomService.getBOMs(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch BOMs",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchBOMs();
  }, [fetchBOMs]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: BOMFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchBOMs();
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

export const useBOM = (id?: number) => {
  const [bom, setBOM] = useState<BOMDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchBOM = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await bomService.getBOMById(id);
        setBOM(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch BOM",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBOM();
  }, [id]);

  return { bom, loading, error };
};

export const useBOMMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addBOM = async (
    bomData: BOMFormData,
  ): Promise<BOMDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await bomService.addBOM(bomData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add BOM");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateBOM = async (
    id: number,
    bomData: Partial<BOMFormData>,
  ): Promise<BOMDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await bomService.updateBOM(id, bomData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update BOM");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteBOM = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await bomService.deleteBOM(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete BOM");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addBOM,
    updateBOM,
    deleteBOM,
    loading,
    error,
  };
};

export const useItemNumbers = () => {
  const [itemNumbers, setItemNumbers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItemNumbers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await bomService.getItemNumbers();
        setItemNumbers(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch item numbers",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItemNumbers();
  }, []);

  return { itemNumbers, loading, error };
};

export const useItemDropdown = () => {
  const [items, setItems] = useState<ItemDropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await bomService.getItemDropdown();
        setItems(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch items",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return { items, loading, error };
};
