import { WarehouseDto } from "../types/warehouse";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface WarehouseListResponse {
  warehouses: WarehouseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface WarehouseFilters {
  search?: string;
  warehouseCode?: string;
  warehouseName?: string;
  locationName?: string;
  branchName?: string;
  city?: string;
  country_Region?: string;
  isActive?: boolean;
}

const API_BASE = "/Warehouse";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  return Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
}

export const warehouseService = {
  exportWarehousesToExcel: async function (search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowWarehouseMasterList?${buildQuery(params)}`;
      
      console.log("Exporting warehouses to Excel from URL:", url);
      // Specify that we expect a binary response (Excel file)
      const res = await HttpService.get(url, {
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error("Failed to export warehouses");
      }
      return await HttpService.handleBlobResponse(res);
    } catch (error) {
      console.error("Error in exportWarehousesToExcel:", error);
      throw error;
    }
  },
  
  importWarehousesFromExcel: async function (file: File): Promise<{ success: boolean; message: string; data?: any }> {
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
      
      console.log("Importing warehouses from Excel file:", file.name);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const url = `${API_BASE}/ImportWarehouseExcel`;
      console.log("Uploading Excel file to:", url);
      
      const res = await HttpService.post(`${API_BASE}/ImportWarehouseExcel`, formData);
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Import response:", data);
      if (!res.ok || !data.Success) {
        console.error("Import failed with status:", res.status);
        return {
          success: false,
          message: data.message || `Import failed with status: ${res.status}`
        };
      }
      return {
        success: true,
        message: "Warehouses imported successfully",
        data
      };
    } catch (error) {
      console.error("Error importing warehouses:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import warehouses"
      };
    }
  },
  async getWarehouses(
    page: number = 1,
    limit: number = 10,
    filters: WarehouseFilters = {}
  ): Promise<WarehouseListResponse> {
    try {
      console.log("Fetching warehouses with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.warehouseCode) params.WarehouseCode = filters.warehouseCode;
      if (filters.warehouseName) params.WarehouseName = filters.warehouseName;

      if (filters.city) params.City = filters.city;
      if (filters.country_Region) params.Country_Region = filters.country_Region;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowWarehouseMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) throw new Error(`Failed to fetch warehouses: ${res.status} ${res.statusText}`);
      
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
        warehouses: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getWarehouses:", error);
      throw error;
    }
  },

  async getWarehouseById(id: number): Promise<WarehouseDto | null> {
    try {
      console.log("Fetching warehouse details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetWarehouseByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch warehouse details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch warehouse details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<WarehouseDto>(res);
      console.log("Warehouse details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getWarehouseById:", error);
      throw error;
    }
  },

  async addWarehouse(warehouseData: Omit<WarehouseDto, "warehouseId">): Promise<WarehouseDto> {
    try {
      console.log("Adding new warehouse:", warehouseData);
      const res = await HttpService.post(`${API_BASE}/AddWarehouseMaster`, warehouseData);
      
      if (!res.ok) {
        console.error(`Failed to add warehouse: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add warehouse: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<WarehouseDto>(res);
      console.log("Warehouse added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addWarehouse:", error);
      throw error;
    }
  },

  async updateWarehouse(id: number, warehouseData: Partial<WarehouseDto>): Promise<WarehouseDto | null> {
    try {
      console.log("Updating warehouse with ID:", id, "Data:", warehouseData);
      const payload = { ...warehouseData, WarehouseId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateWarehouseMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update warehouse: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update warehouse: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<WarehouseDto>(res);
      console.log("Warehouse updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateWarehouse:", error);
      throw error;
    }
  },

  async deleteWarehouse(id: number): Promise<boolean> {
    try {
      console.log("Deleting warehouse with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteWarehouseMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete warehouse: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete warehouse: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete warehouse response:", data);
      return data.Status === 200;
    } catch (error) {
      console.error("Error in deleteWarehouse:", error);
      throw error;
    }
  },
};
