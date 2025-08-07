import { useState, useEffect, useCallback } from "react";
import { PMChecklistHeaderDto, PMChecklistHeaderFormData, PMChecklistHeaderListResponse, PMChecklistHeaderFilters } from "../types/pmChecklistHeader";
import { pmChecklistHeaderService } from "../services/pmChecklistHeaderService";

export const usePMChecklistHeaderList = () => {
  const [data, setData] = useState<PMChecklistHeaderListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<PMChecklistHeaderFilters>({});

  const fetchPMChecklistHeaders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await pmChecklistHeaderService.getPMChecklistHeaders(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch PM checklist headers",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchPMChecklistHeaders();
  }, [fetchPMChecklistHeaders]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: PMChecklistHeaderFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchPMChecklistHeaders();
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

export const usePMChecklistHeader = (id?: number) => {
  const [pmChecklistHeader, setPMChecklistHeader] = useState<PMChecklistHeaderDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchPMChecklistHeader = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await pmChecklistHeaderService.getPMChecklistHeaderById(id);
        setPMChecklistHeader(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch PM checklist header",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPMChecklistHeader();
  }, [id]);

  return { pmChecklistHeader, loading, error };
};

export const usePMChecklistHeaderMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPMChecklistHeader = async (
    pmChecklistHeaderData: Omit<PMChecklistHeaderDto, "pmChecklistId">,
  ): Promise<PMChecklistHeaderDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await pmChecklistHeaderService.addPMChecklistHeader(pmChecklistHeaderData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add PM checklist header");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updatePMChecklistHeader = async (
    id: number,
    pmChecklistHeaderData: Partial<PMChecklistHeaderDto>,
  ): Promise<PMChecklistHeaderDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await pmChecklistHeaderService.updatePMChecklistHeader(id, pmChecklistHeaderData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update PM checklist header");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deletePMChecklistHeader = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await pmChecklistHeaderService.deletePMChecklistHeader(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete PM checklist header");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addPMChecklistHeader,
    updatePMChecklistHeader,
    deletePMChecklistHeader,
    loading,
    error,
  };
};
