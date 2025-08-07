import { useState, useEffect, useCallback } from "react";
import { QualityChecklistHeaderDto, ChecklistHeaderFormData } from "../types/checklistHeader";
import {
  checklistHeaderService,
  ChecklistHeaderListResponse,
  ChecklistHeaderFilters,
} from "../services/checklistHeaderService";

export const useChecklistHeaderList = () => {
  const [data, setData] = useState<ChecklistHeaderListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<ChecklistHeaderFilters>({});

  const fetchChecklistHeaders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await checklistHeaderService.getChecklistHeaders(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch checklist headers",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchChecklistHeaders();
  }, [fetchChecklistHeaders]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: ChecklistHeaderFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchChecklistHeaders();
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

export const useChecklistHeader = (id?: number) => {
  const [checklistHeader, setChecklistHeader] = useState<QualityChecklistHeaderDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchChecklistHeader = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await checklistHeaderService.getChecklistHeaderById(id);
        setChecklistHeader(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch checklist header",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchChecklistHeader();
  }, [id]);

  return { checklistHeader, loading, error };
};

export const useChecklistHeaderMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addChecklistHeader = async (
    checklistHeaderData: ChecklistHeaderFormData,
  ): Promise<QualityChecklistHeaderDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await checklistHeaderService.addChecklistHeader(checklistHeaderData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add checklist header");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateChecklistHeader = async (
    id: number,
    checklistHeaderData: Partial<ChecklistHeaderFormData>,
  ): Promise<QualityChecklistHeaderDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await checklistHeaderService.updateChecklistHeader(id, checklistHeaderData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update checklist header");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteChecklistHeader = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await checklistHeaderService.deleteChecklistHeader(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete checklist header");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addChecklistHeader,
    updateChecklistHeader,
    deleteChecklistHeader,
    loading,
    error,
  };
};
