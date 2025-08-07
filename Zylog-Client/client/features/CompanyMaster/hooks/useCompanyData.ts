import { useState, useEffect, useCallback } from "react";
import { Company, CompanyFormData } from "../types/company";
import {
  companyService,
  CompanyListResponse,
  CompanyFilters,
} from "../services/companyService";

export const useCompanyList = () => {
  const [data, setData] = useState<CompanyListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<CompanyFilters>({});

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await companyService.getCompanies(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch companies",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (newFilters: CompanyFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  };

  const refresh = () => {
    fetchCompanies();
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

export const useCompany = (id?: string) => {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchCompany = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await companyService.getCompanyById(id);
        setCompany(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch company",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [id]);

  return { company, loading, error };
};

export const useCompanyMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addCompany = async (
    companyData: CompanyFormData,
  ): Promise<Company | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await companyService.addCompany(companyData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add company");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateCompany = async (
    id: string,
    companyData: Partial<CompanyFormData>,
  ): Promise<Company | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await companyService.updateCompany(id, companyData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update company");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteCompany = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await companyService.deleteCompany(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete company");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addCompany,
    updateCompany,
    deleteCompany,
    loading,
    error,
  };
};

export const useIndustries = () => {
  const [industries, setIndustries] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIndustries = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await companyService.getIndustries();
        setIndustries(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch industries",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchIndustries();
  }, []);

  return { industries, loading, error };
};
