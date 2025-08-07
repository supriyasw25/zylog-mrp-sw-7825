import { useState, useEffect, useCallback } from "react";
import { ItemLocationDto, ItemLocationFormData } from "../types/itemLocation";
import {
  itemLocationService,
  ItemLocationListResponse,
  ItemLocationFilters,
} from "../services/itemLocationService";

export const useItemLocationList = () => {
  const [data, setData] = useState<ItemLocationListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<ItemLocationFilters>({});

  const fetchItemLocations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemLocationService.getItemLocations(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch item locations",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchItemLocations();
  }, [fetchItemLocations]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: ItemLocationFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchItemLocations();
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

export const useItemLocation = (id?: number) => {
  const [itemLocation, setItemLocation] = useState<ItemLocationDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchItemLocation = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await itemLocationService.getItemLocationById(id);
        setItemLocation(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch item location",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItemLocation();
  }, [id]);

  return { itemLocation, loading, error };
};

export const useItemLocationMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addItemLocation = async (
    itemLocationData: Omit<ItemLocationDto, 'itemLocationID'>,
  ): Promise<ItemLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemLocationService.addItemLocation(itemLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add item location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateItemLocation = async (
    id: number,
    itemLocationData: Partial<ItemLocationDto>,
  ): Promise<ItemLocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemLocationService.updateItemLocation(id, itemLocationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update item location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteItemLocation = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await itemLocationService.deleteItemLocation(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete item location");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addItemLocation,
    updateItemLocation,
    deleteItemLocation,
    loading,
    error,
  };
};

export const useItemLocationLookups = () => {
  const [companies, setCompanies] = useState<{ id: string; companyName: string }[]>([]);
  const [branches, setBranches] = useState<{ id: string; branchName: string; companyId: string }[]>([]);
  const [items, setItems] = useState<{ id: string; itemNo: string }[]>([]);
  const [locationTypes, setLocationTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBranchesForCompany = useCallback(async (companyId: string) => {
    if (!companyId || companyId === "0") {
      console.log('No valid company ID provided, clearing branches');
      setBranches([]);
      return;
    }

    try {
      console.log('Fetching branches for company ID:', companyId);
      const branchesData = await itemLocationService.getBranches(companyId);
      console.log('Loaded branches for company:', branchesData);
      setBranches(branchesData);
    } catch (err) {
      console.error('Error fetching branches:', err);
      setBranches([]); // Clear branches on error
      setError(err instanceof Error ? err.message : "Failed to fetch branches");
    }
  }, []);

  useEffect(() => {
    const fetchLookupData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [companiesRes, itemsRes, locationTypesRes] = await Promise.all([
          itemLocationService.getCompanies(),
          itemLocationService.getItems(),
          itemLocationService.getLocationTypes(),
        ]);
        console.log('Loaded companies:', companiesRes);
        setCompanies(companiesRes);
        setItems(itemsRes);
        setLocationTypes(locationTypesRes);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch lookup data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLookupData();
  }, []);

  const getFilteredBranches = useCallback((companyId: string) => {
    console.log('Filtering branches for companyId:', companyId);
    console.log('Available branches:', branches);
    const filtered = branches.filter(branch => branch.companyId === companyId);
    console.log('Filtered branches:', filtered);
    return filtered;
  }, [branches]);

  return { 
    companies, 
    branches, 
    items,
    fetchBranchesForCompany, 
    locationTypes, 
    loading, 
    error, 
    getFilteredBranches 
  };
};

export const useItemLocationFilters = () => {
  const [filterOptions, setFilterOptions] = useState<{
    companies: string[];
    branches: string[];
    items: string[];
    locationTypes: string[];
    locationNames: string[];
  }>({
    companies: [],
    branches: [],
    items: [],
    locationTypes: [],
    locationNames: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await itemLocationService.getFilterOptions();
        setFilterOptions(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch filter options",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFilterOptions();
  }, []);

  return { filterOptions, loading, error };
};
