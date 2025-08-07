import { useState, useEffect, useCallback } from "react";
import { ItemDto, ItemFormData } from "../types/item";
import {
  itemService,
  ItemListResponse,
  ItemFilters,
} from "../services/itemService";
import { companyService } from "../../CompanyMaster/services/companyService";

export const useItemList = () => {
  const [data, setData] = useState<ItemListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<ItemFilters>({});

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemService.getItems(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch items",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: ItemFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchItems();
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

export const useItem = (id?: number) => {
  const [item, setItem] = useState<ItemDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchItem = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await itemService.getItemById(id);
        
        // If we have a companyId, fetch the company details to get the name
        if (response && response.companyId) {
          try {
            const companyResponse = await companyService.getCompanyById(response.companyId.toString());
            if (companyResponse) {
              // Add companyName to the item object
              response.companyName = companyResponse.companyName;
            }
          } catch (companyError) {
            console.error("Failed to fetch company details:", companyError);
            // Continue without company name
          }
        }
        
        setItem(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch item",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  return { item, loading, error };
};

export const useItemMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addItem = async (
    itemData: ItemFormData,
  ): Promise<ItemDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemService.addItem(itemData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add item");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (
    id: number,
    itemData: Partial<ItemFormData>,
  ): Promise<ItemDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await itemService.updateItem(id, itemData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update item");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await itemService.deleteItem(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete item");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const importItemExcel = async (file: File): Promise<any> => {
    setLoading(true);
    setError(null);
    try {
      const result = await itemService.importItemExcel(file);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to import items");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    addItem,
    updateItem,
    deleteItem,
    importItemExcel,
    loading,
    error,
  };
};
