import { useState, useEffect, useCallback } from "react";
import { Branch, BranchFormData } from "../types/branch";
import { branchService, BranchListResponse, BranchFilters } from "../services/branchService";
import { Company } from "../../CompanyMaster/types/company";
import { CompanyDropdownItem } from "../types/companyDropdown";

export const useBranchList = () => {
  const [data, setData] = useState<BranchListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<BranchFilters>({});

  const fetchBranches = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await branchService.getBranches(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch branches");
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchBranches();
  }, [fetchBranches]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: BranchFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchBranches();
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

export const useBranch = (id?: string | number) => {
  const [branch, setBranch] = useState<Branch | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchBranch = async () => {
      setLoading(true);
      setError(null);
      try {
        // Pass id directly - branchService.getBranchById now accepts string | number
        const response = await branchService.getBranchById(id);
        setBranch(response);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch branch");
      } finally {
        setLoading(false);
      }
    };
    fetchBranch();
  }, [id]);

  return { branch, loading, error };
};

export const useBranchMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addBranch = async (branchData: BranchFormData): Promise<Branch | null> => {
    setLoading(true);
    setError(null);
    try {
      // Set default status if not provided
      const dataToSubmit = {
        ...branchData,
        status: branchData.status || 'active',
      };
      const response = await branchService.addBranch(dataToSubmit as any);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add branch");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateBranch = async (id: string | number, branchData: Partial<BranchFormData>): Promise<Branch | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await branchService.updateBranch(id, branchData as any);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update branch");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteBranch = async (id: string | number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await branchService.deleteBranch(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete branch");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addBranch,
    updateBranch,
    deleteBranch,
    loading,
    error,
  };
};

export const useCompanyLOV = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    branchService.getCompanies()
      .then((res) => setCompanies(res))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to fetch companies"))
      .finally(() => setLoading(false));
  }, []);

  return { companies, loading, error };
}; 

export const useCompanyDropdown = (initialSearch?: string) => {
  const [companies, setCompanies] = useState<CompanyDropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState(initialSearch || '');
  const [allCompanies, setAllCompanies] = useState<CompanyDropdownItem[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<CompanyDropdownItem | null>(null);

  const fetchCompanies = useCallback(async (search?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await branchService.getCompanyDropdown(search);
      setCompanies(data);
      
      // If this is an empty search, cache all companies
      if (!search || search.trim() === '') {
        setAllCompanies(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch company dropdown");
    } finally {
      setLoading(false);
    }
  }, []);

  // Helper function to fetch a specific company by ID
  const fetchCompanyById = useCallback(async (companyId: string | number) => {
    if (!companyId) return Promise.resolve(null);
    
    setLoading(true);
    try {
      // First check if it's in our cached companies
      const existingCompany = [...allCompanies, ...companies].find(c => 
        String(c.companyId) === String(companyId)
      );
      
      if (existingCompany) {
        console.log("Found existing company:", existingCompany);
        setSelectedCompany(existingCompany);
        return Promise.resolve(existingCompany);
      }
      
      // If not found, fetch all companies to ensure we have it
      const data = await branchService.getCompanyDropdown('');
      setAllCompanies(data);
      setCompanies(data);
      
      const company = data.find(c => String(c.companyId) === String(companyId));
      if (company) {
        console.log("Found company by ID:", company);
        setSelectedCompany(company);
        return Promise.resolve(company);
      } else {
        console.log("Company not found in data for ID:", companyId);
        return Promise.resolve(null);
      }
    } catch (err) {
      console.error("Failed to fetch company by ID:", err);
      return Promise.resolve(null);
    } finally {
      setLoading(false);
    }
  }, [allCompanies, companies]);

  useEffect(() => {
    fetchCompanies(searchTerm);
  }, [fetchCompanies, searchTerm]);

  // Ensure the displayed companies include the selected company
  const getDisplayCompanies = useCallback(() => {
    const displayCompanies = searchTerm.trim() === '' ? allCompanies : companies;
    
    // If we have a selected company that's not in the current list, add it
    if (selectedCompany && !displayCompanies.some(c => String(c.companyId) === String(selectedCompany.companyId))) {
      console.log("Adding selected company to dropdown:", selectedCompany);
      return [selectedCompany, ...displayCompanies];
    }
    
    return displayCompanies;
  }, [searchTerm, allCompanies, companies, selectedCompany]);

  return { 
    companies: getDisplayCompanies(),
    loading, 
    error, 
    searchTerm, 
    setSearchTerm,
    selectedCompany,
    fetchCompanyById,
    refresh: fetchCompanies 
  };
};