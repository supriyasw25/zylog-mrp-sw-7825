import { useState, useEffect, useCallback } from "react";
import { StageCycleTimeDto, StageCycleTimeFormData, StageCycleTimeListResponse, StageCycleTimeFilters } from "../types/stageCycleTime";
import { stageCycleTimeService } from "../services/stageCycleTimeService";

export const useStageCycleTimeList = () => {
  const [data, setData] = useState<StageCycleTimeListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<StageCycleTimeFilters>({});

  const fetchStageCycleTimes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await stageCycleTimeService.getStageCycleTimes(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch stage cycle times",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchStageCycleTimes();
  }, [fetchStageCycleTimes]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: StageCycleTimeFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchStageCycleTimes();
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

export const useStageCycleTime = (id?: number) => {
  const [stageCycleTime, setStageCycleTime] = useState<StageCycleTimeDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchStageCycleTime = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await stageCycleTimeService.getStageCycleTimeById(id);
        setStageCycleTime(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch stage cycle time",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStageCycleTime();
  }, [id]);

  return { stageCycleTime, loading, error };
};

export const useStageCycleTimeMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addStageCycleTime = async (
    stageCycleTimeData: Omit<StageCycleTimeDto, "stageId">,
  ): Promise<StageCycleTimeDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await stageCycleTimeService.addStageCycleTime(stageCycleTimeData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add stage cycle time");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateStageCycleTime = async (
    id: number,
    stageCycleTimeData: Partial<StageCycleTimeDto>,
  ): Promise<StageCycleTimeDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await stageCycleTimeService.updateStageCycleTime(id, stageCycleTimeData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update stage cycle time");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteStageCycleTime = async (id: number): Promise<any> => {
    setLoading(true);
    setError(null);
    try {
      const response = await stageCycleTimeService.deleteStageCycleTime(id);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete stage cycle time");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    addStageCycleTime,
    updateStageCycleTime,
    deleteStageCycleTime,
    loading,
    error,
  };
};
