import { useState, useEffect, useCallback } from "react";
import { AlarmDto, AlarmFormData } from "../types/alarm";
import {
  alarmService,
  AlarmListResponse,
  AlarmFilters,
  MachineDropdownItem
} from "../services/alarmService";

export const useAlarmList = () => {
  const [data, setData] = useState<AlarmListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<AlarmFilters>({});

  const fetchAlarms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await alarmService.getAlarms(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch alarms",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchAlarms();
  }, [fetchAlarms]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: AlarmFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchAlarms();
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

export const useAlarm = (id?: number) => {
  const [alarm, setAlarm] = useState<AlarmDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      console.log("No alarm ID provided to useAlarm hook");
      return;
    }

    console.log("Fetching alarm with ID:", id);
    
    const fetchAlarm = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("Calling alarmService.getAlarmById with ID:", id);
        const response = await alarmService.getAlarmById(id);
        console.log("Received alarm data:", response);
        setAlarm(response);
      } catch (err) {
        console.error("Error fetching alarm:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch alarm",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAlarm();
  }, [id]);

  return { alarm, loading, error };
};

export const useAlarmMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addAlarm = async (
    alarmData: AlarmFormData,
  ): Promise<AlarmDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await alarmService.addAlarm(alarmData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add alarm");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateAlarm = async (
    id: number,
    alarmData: Partial<AlarmFormData>,
  ): Promise<AlarmDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await alarmService.updateAlarm(id, alarmData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update alarm");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteAlarm = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await alarmService.deleteAlarm(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete alarm");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addAlarm,
    updateAlarm,
    deleteAlarm,
    loading,
    error,
  };
};

export const useMachines = () => {
  const [machines, setMachines] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMachines = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await alarmService.getMachines();
        setMachines(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch machines",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMachines();
  }, []);

  return { machines, loading, error };
};

export const useMachineDropdown = () => {
  const [machines, setMachines] = useState<MachineDropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMachineDropdown = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await alarmService.getMachineDropdown();
        setMachines(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch machine dropdown data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMachineDropdown();
  }, []);

  return { machines, loading, error };
};
