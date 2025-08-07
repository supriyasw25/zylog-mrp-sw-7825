import { useState, useEffect, useCallback } from "react";
import { GateEntry, GateEntryFormData, GateEntryWithItems } from "../types/gateEntry";
import {
  gateEntryService,
  GateEntryListResponse,
  GateEntryFilters,
} from "../services/gateEntryService";

export const useGateEntryList = () => {
  const [data, setData] = useState<GateEntryListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<GateEntryFilters>({});

  const fetchGateEntries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await gateEntryService.getGateEntries(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch gate entries",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchGateEntries();
  }, [fetchGateEntries]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: GateEntryFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchGateEntries();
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

export const useGateEntry = (id?: string) => {
  const [gateEntry, setGateEntry] = useState<GateEntryWithItems | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchGateEntry = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getGateEntryById(id);
        setGateEntry(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch gate entry",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGateEntry();
  }, [id]);

  return { gateEntry, loading, error };
};

export const useGateEntryMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addGateEntry = async (
    gateEntryData: GateEntryFormData,
  ): Promise<GateEntry | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await gateEntryService.addGateEntry(gateEntryData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add gate entry");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateGateEntry = async (
    id: string,
    gateEntryData: Partial<GateEntryFormData>,
  ): Promise<GateEntry | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await gateEntryService.updateGateEntry(id, gateEntryData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update gate entry");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteGateEntry = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await gateEntryService.deleteGateEntry(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete gate entry");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addGateEntry,
    updateGateEntry,
    deleteGateEntry,
    loading,
    error,
  };
};

export const useDocumentTypes = () => {
  const [documentTypes, setDocumentTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDocumentTypes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getDocumentTypes();
        setDocumentTypes(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch document types",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDocumentTypes();
  }, []);

  return { documentTypes, loading, error };
};

export const useSuppliers = () => {
  const [suppliers, setSuppliers] = useState<{ code: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuppliers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getSuppliers();
        setSuppliers(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch suppliers",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSuppliers();
  }, []);

  return { suppliers, loading, error };
};

export const useTransporters = () => {
  const [transporters, setTransporters] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransporters = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getTransporters();
        setTransporters(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch transporters",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransporters();
  }, []);

  return { transporters, loading, error };
};

export const useBranches = () => {
  const [branches, setBranches] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBranches = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getBranches();
        setBranches(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch branches",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  return { branches, loading, error };
};

export const useDepartments = () => {
  const [departments, setDepartments] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDepartments = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await gateEntryService.getDepartments();
        setDepartments(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch departments",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  return { departments, loading, error };
};
