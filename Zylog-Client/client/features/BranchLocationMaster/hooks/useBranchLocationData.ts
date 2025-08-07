import { useState, useEffect, useCallback } from "react";
import { BranchLocationDto, BranchLocationFormData, BranchLocationListResponse, BranchLocationFilters } from "../types/branchLocation";
import { BranchDropdownItem, CompanyDropdownItem } from "../types/dropdowns";
import { branchLocationService } from "../services/branchLocationService";

export const useBranchDropdown = (companyId?: number) => {
  const [branches, setBranches] = useState<BranchDropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBranches = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await branchLocationService.getBranchDropdown(companyId);
        setBranches(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch branches",
        );
      } finally {
        setLoading(false);
      }
    };

    if (!companyId) {
      setBranches([]);
      setLoading(false);
      return;
    }

    fetchBranches();
  }, [companyId]);

  return { branches, loading, error };
};

export const useCompanyDropdown = () => {
  const [companies, setCompanies] = useState<CompanyDropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await branchLocationService.getCompanyDropdown();
        setCompanies(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch companies",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  return { companies, loading, error };
};

export const useBranchLocationList = () => {
  const [data, setData] = useState<BranchLocationListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<BranchLocationFilters>({});

  const fetchBranchLocations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await branchLocationService.getBranchLocations(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch branch locations",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchBranchLocations();
  }, [fetchBranchLocations]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: BranchLocationFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchBranchLocations();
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

export const useBranchLocation = (id?: number) => {
  const [branchLocation, setBranchLocation] = useState<BranchLocationDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchBranchLocation = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await branchLocationService.getBranchLocationById(id);
        setBranchLocation(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch branch location",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBranchLocation();
  }, [id]);

  return { branchLocation, loading, error };
};

export const useBranchLocationMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addBranchLocation = async (
    branchLocationData: BranchLocationFormData,
  ): Promise<BranchLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await branchLocationService.addBranchLocation(branchLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add branch location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateBranchLocation = async (
    id: number,
    branchLocationData: Partial<BranchLocationFormData>,
  ): Promise<BranchLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await branchLocationService.updateBranchLocation(id, branchLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update branch location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteBranchLocation = async (id: number): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    setError(null);
    try {
      const result = await branchLocationService.deleteBranchLocation(id);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to delete branch location";
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    addBranchLocation,
    updateBranchLocation,
    deleteBranchLocation,
    loading,
    error,
  };
};

export const useCompaniesAndBranches = () => {
  const [companies, setCompanies] = useState<string[]>([]);
  const [branches, setBranches] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompaniesAndBranches = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await branchLocationService.getCompaniesAndBranches();
        setCompanies(response.companies);
        setBranches(response.branches);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch companies and branches",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompaniesAndBranches();
  }, []);

  return { companies, branches, loading, error };
};
