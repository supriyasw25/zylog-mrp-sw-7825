 

import { ItemDto } from "../types/item";
import { AuthService } from "../../../services/authService";
import HttpService from "../../../services/httpService";

export interface ItemListResponse {
  items: ItemDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ItemFilters {
  search?: string;
  itemGrpName?: string;
  isActive?: boolean;
}

const API_BASE = "/Item";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const itemService = {
  /**
   * Process a batch by batchNumber
   * @param batchNumber The batch number to process
   * @returns Promise<any>
   */
  async processBatch(batchNumber: string): Promise<any> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/ProcessBatch/${encodeURIComponent(batchNumber)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || `Failed to process batch: ${batchNumber}`);
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error in processBatch:", error);
      throw error;
    }
  },
  /**
   * Validate a batch by batchNumber
   * @param batchNumber The batch number to validate
   * @returns Promise<any>
   */
  async validateBatch(batchNumber: string): Promise<any> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/ValidateBatch/${encodeURIComponent(batchNumber)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || `Failed to validate batch: ${batchNumber}`);
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error in validateBatch:", error);
      throw error;
    }
  },
  /**
   * Export a batch by batchNumber
   * @param batchNumber The batch number to export
   * @returns Promise<Blob>
   */
  async exportBatch(batchNumber: string): Promise<Blob> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/ExportBatch/${encodeURIComponent(batchNumber)}`;
      const res = await fetch(url, {
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        try {
          const errorData = await res.json();
          throw new Error(errorData.message || `Failed to export batch: ${batchNumber}`);
        } catch (jsonError) {
          throw new Error(`Failed to export batch: ${res.status} ${res.statusText}`);
        }
      }
      const blob = await res.blob();
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      return new Blob([blob], {
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
    } catch (error) {
      console.error("Error in exportBatch:", error);
      throw error;
    }
  },

  async deleteItemBatchById(itemBatchId: string | number): Promise<any> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/DeleteItemBatchById/${itemBatchId}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || `Failed to delete item batch with id: ${itemBatchId}`);
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error in deleteItemBatchById:", error);
      throw error;
    }
  },

  /**
   * Delete an entire batch by batchId
   * @param batchId The batch ID to delete
   * @returns Promise<any>
   */
  async deleteBatch(batchNumber : string ): Promise<any> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/DeleteBatch/${batchNumber }`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || `Failed to delete batch with id: ${batchNumber }`);
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error in deleteBatch:", error);
      throw error;
    }
  },
  async getPreviewByBatch(batchNumber: string): Promise<any> {
    try {
      const url = `${HttpService.baseURL}${API_BASE}/GetPreviewByBatch/${encodeURIComponent(batchNumber)}`;
      const res = await fetch(url, {
        method: "GET",
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || `Failed to fetch preview for batch: ${batchNumber}`);
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error in getPreviewByBatch:", error);
      throw error;
    }
  },
  exportItemsToExcel: async function (search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${HttpService.baseURL}${API_BASE}/ShowItemMasterList?${buildQuery(params)}`;
      
      console.log("Exporting items to Excel from URL:", url);
      // Using fetch for blob response as HttpService might not support blob response type
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      
      if (!res.ok) {
        // For error responses, try to get error message from JSON
        try {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to export items");
        } catch (jsonError) {
          throw new Error(`Failed to export items: ${res.status} ${res.statusText}`);
        }
      }
      
      // For successful response, get the blob directly without parsing as JSON
      const blob = await res.blob();
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      
      // Return the blob with the correct MIME type
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportItemsToExcel:", error);
      throw error;
    }
  },
  
  importItemsFromExcel: async function (file: File): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      // Validate file type
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        return {
          success: false,
          message: "Invalid file format. Please upload an Excel file (.xlsx or .xls)"
        };
      }
      
      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        return {
          success: false,
          message: "File size exceeds the limit of 5MB"
        };
      }
      
      console.log("Importing items from Excel file:", file.name);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const url = `${HttpService.baseURL}${API_BASE}/ImportItemExcel`;
      console.log("Uploading Excel file to:", url);

      const token = AuthService.getToken();
      const headers: Record<string, string> = {};

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // Using fetch for FormData uploads as HttpService might not handle FormData properly
      const res = await fetch(url, {
        method: "POST",
        body: formData,
        headers: headers
      });
      
      const data = await res.json();
      console.log("Import response:", data);
      
      if (!res.ok) {
        console.error("Import failed with status:", res.status);
        return {
          success: false,
          message: data.message || `Import failed with status: ${res.status}`
        };
      }
      
      return {
        success: true,
        message: "Items imported successfully",
        data: {
          ...data,
          batch: data || {
            batchId: `batch-${new Date().toISOString().replace(/[:.]/g, '-')}`,
            batchNumber: `batch-${new Date().toISOString().split('T')[0]}-${new Date().toTimeString().slice(0,8).replace(/:/g, '-')}`,
            createdBy: "admin",
            createdDate: new Date().toLocaleString(),
            totalRecords: data.totalRecords || 0,
            validRecords: data.validRecords || 0,
            errorRecords: data.errorRecords || 0,
            status: "pending"
          },
          records: data.records || []
        }
      };
    } catch (error) {
      console.error("Error importing items:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import items"
      };
    }
  },
  async getItems(
    page: number = 1,
    limit: number = 10,
    filters: ItemFilters = {}
  ): Promise<ItemListResponse> {
    try {
      console.log("Fetching items with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.itemGrpName && filters.itemGrpName !== "all") 
        params.ItemGrpName = filters.itemGrpName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowItemMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch items: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch items: ${res.status} ${res.statusText}`);
      }
      
      // Check for pagination info in headers
      let headerPagination = null;
      const paginationHeader = res.headers.get('X-Pagination') || 
                             res.headers.get('Pagination') || 
                             res.headers.get('x-pagination') ||
                             res.headers.get('pagination');
      
      if (paginationHeader) {
        try {
          headerPagination = JSON.parse(paginationHeader);
          console.log("Pagination header found:", headerPagination);
        } catch (error) {
          console.error("Error parsing pagination header:", error);
        }
      } else {
        console.log("No pagination header found");
        // Log all available headers for debugging
        console.log("Available headers:", 
          [...new Set(res.headers.entries())].reduce((obj, [key, val]) => {
            obj[key] = val;
            return obj;
          }, {} as Record<string, string>)
        );
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("API response data:", data);

      // Extract pagination info from response headers if available, otherwise fall back to body
      const total = headerPagination?.totalItems || data.totalItems || data.total || 0;
      const pageNum = headerPagination?.currentPage || data.currentPage || data.page || page;
      const pageSize = headerPagination?.itemsPerPage || data.itemsPerPage || data.pageSize || limit;
      const totalPages = headerPagination?.totalPages || data.totalPages || Math.ceil(total / pageSize);

      console.log("Pagination info:", { total, pageNum, pageSize, totalPages });
      
      return {
        items: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getItems:", error);
      throw error;
    }
  },

  async getItemById(id: number): Promise<ItemDto | null> {
    try {
      console.log("Fetching item details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowItemMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch item details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch item details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemDto>(res);
      console.log("Item details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getItemById:", error);
      throw error;
    }
  },

  async addItem(itemData: Omit<ItemDto, "itemId">): Promise<ItemDto> {
    try {
      console.log("Adding new item:", itemData);
      const res = await HttpService.post(`${API_BASE}/AddItemMaster`, itemData);
      
      if (!res.ok) {
        console.error(`Failed to add item: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add item: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemDto>(res);
      console.log("Item added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addItem:", error);
      throw error;
    }
  },

  async updateItem(id: number, itemData: Partial<ItemDto>): Promise<ItemDto | null> {
    try {
      console.log("Updating item with ID:", id, "Data:", itemData);
      const res = await HttpService.post(`${API_BASE}/UpdateItemMasterDetails`, { ...itemData, ItemId: id });
      
      if (!res.ok) {
        console.error(`Failed to update item: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update item: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemDto>(res);
      console.log("Item updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateItem:", error);
      throw error;
    }
  },

 async deleteItem(id: number): Promise<boolean> {
  try {
    console.log("Deleting item with ID:", id);
    const res = await HttpService.post(`${API_BASE}/DeleteItemMasterDetails/${id}`, {});

    if (!res.ok) {
      console.error(`Failed to delete item: ${res.status} ${res.statusText}`);
      return false;
    }

    const data = await HttpService.handleJsonResponse<any>(res);
    console.log("Delete operation response:", data);
    return data.status === 200; // ensure this matches your API response
  } catch (error) {
    console.error("Error in deleteItem:", error);
    return false;
  }
},

  async importItemExcel(file: File): Promise<any> {
    try {
      console.log("Importing items from Excel file");
      const formData = new FormData();
      formData.append('file', file);
      
      // Using fetch for FormData uploads as HttpService might not handle FormData properly
      const res = await fetch(`${HttpService.baseURL}${API_BASE}/ImportItemExcel`, {
        method: "POST",
        body: formData,
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      
      if (!res.ok) {
        console.error(`Failed to import items: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to import items: ${res.status} ${res.statusText}`);
      }
      
      const data = await res.json();
      console.log("Items imported successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in importItemExcel:", error);
      throw error;
    }
  },
  
  async importLocationExcel(file: File): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      // Validate file type
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        return {
          success: false,
          message: "Invalid file format. Please upload an Excel file (.xlsx or .xls)"
        };
      }
      
      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        return {
          success: false,
          message: "File size exceeds the limit of 5MB"
        };
      }
      
      console.log("Importing locations from Excel file:", file.name);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const url = `${HttpService.baseURL}/Location/ImportLocationExcel`;
      console.log("Uploading Excel file to:", url);
      
      // Using fetch for FormData uploads as HttpService might not handle FormData properly
      const res = await fetch(url, {
        method: "POST",
        body: formData,
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      
      const data = await res.json();
      console.log("Import response:", data);
      
      if (!res.ok) {
        console.error("Import failed with status:", res.status);
        return {
          success: false,
          message: data.message || `Import failed with status: ${res.status}`
        };
      }
      
      return {
        success: true,
        message: "Locations imported successfully",
        data
      };
    } catch (error) {
      console.error("Error importing locations:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import locations"
      };
    }
  },
};
