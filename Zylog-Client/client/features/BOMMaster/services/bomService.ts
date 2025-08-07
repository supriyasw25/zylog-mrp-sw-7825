import { BOMDto, ItemDropdownItem } from "../types/bom";
import HttpService from "../../../services/httpService";

export interface BOMListResponse {
  boms: BOMDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BOMFilters {
  search?: string;
  itemNo?: string;
  parentItemNo?: string;
  isActive?: boolean;
}

const API_BASE = "/BOM";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const bomService = {
  exportBOMsToExcel: async function (search?: string): Promise<Blob> {
    try {
      console.log("Exporting BOMs to Excel with search:", search);
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowBOMMasterList?${buildQuery(params)}`;
      
      console.log("Exporting BOMs to Excel from URL:", url);
      // Using fetch for blob response as HttpService might not support blob response type
      const res = await fetch(url, { method: "GET" });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error(`Failed to export BOMs: ${res.status} ${res.statusText}`);
      }
      
      return await res.blob();
    } catch (error) {
      console.error("Error in exportBOMsToExcel:", error);
      throw error;
    }
  },

  async getBOMs(
    page: number = 1,
    limit: number = 10,
    filters: BOMFilters = {},
    isExcelDownload: boolean = false
  ): Promise<BOMListResponse> {
    try {
      console.log("Fetching BOMs with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
        Isexceldownload: isExcelDownload,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.itemNo && filters.itemNo !== "all") params.ItemNo = filters.itemNo;
      if (filters.parentItemNo && filters.parentItemNo !== "all") params.ParentItemNo = filters.parentItemNo;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowBOMMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) throw new Error(`Failed to fetch BOMs: ${res.status} ${res.statusText}`);
      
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
      
      const data = await res.json();
      console.log("API response data:", data);

      // Extract pagination info from response headers if available, otherwise fall back to body
      const total = headerPagination?.totalItems || data.totalItems || data.total || 0;
      const pageNum = headerPagination?.currentPage || data.currentPage || data.page || page;
      const pageSize = headerPagination?.itemsPerPage || data.itemsPerPage || data.pageSize || limit;
      const totalPages = headerPagination?.totalPages || data.totalPages || Math.ceil(total / pageSize);

      console.log("Pagination info:", { total, pageNum, pageSize, totalPages });
      
      return {
        boms: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getBOMs:", error);
      throw error;
    }
  },

  async getBOMById(id: number): Promise<BOMDto | null> {
    try {
      console.log("Fetching BOM details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetBOMByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch BOM details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch BOM details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BOMDto>(res);
      console.log("BOM details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getBOMById:", error);
      throw error;
    }
  },

  async getBOMByDetails(id: number): Promise<BOMDto | null> {
    try {
      console.log("Fetching BOM details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetBOMByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch BOM details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch BOM details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BOMDto>(res);
      console.log("BOM details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getBOMByDetails:", error);
      throw error;
    }
  },

  async addBOM(bomData: Omit<BOMDto, "bomId">): Promise<BOMDto> {
    try {
      console.log("Adding new BOM:", bomData);
      const res = await HttpService.post(`${API_BASE}/AddBOMMaster`, bomData);
      
      if (!res.ok) {
        console.error(`Failed to add BOM: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add BOM: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BOMDto>(res);
      console.log("BOM added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addBOM:", error);
      throw error;
    }
  },

  async updateBOM(id: number, bomData: Partial<BOMDto>): Promise<BOMDto | null> {
    try {
      console.log("Updating BOM with ID:", id, "Data:", bomData);
      const payload = { ...bomData, BomId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateBOMMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update BOM: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update BOM: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BOMDto>(res);
      console.log("BOM updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateBOM:", error);
      throw error;
    }
  },

  async deleteBOM(id: number): Promise<boolean> {
    try {
      console.log("Deleting BOM with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteBOMMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete BOM: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete BOM: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete BOM response:", data);
      return data.status === 200;
    } catch (error) {
      console.error("Error in deleteBOM:", error);
      throw error;
    }
  },

  async getItemNumbers(): Promise<string[]> {
    try {
      console.log("Fetching all item numbers");
      const url = `${API_BASE}/ShowBOMMasterList?PageNumber=1&PageSize=1000`;
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch item numbers: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch item numbers: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      const boms = data.items || data || [];
      const itemNumbers = Array.from(new Set([
        ...boms.map((b: any) => b.itemNo || b.ItemNo).filter(Boolean),
        ...boms.map((b: any) => b.parentItemNo || b.ParentItemNo).filter(Boolean)
      ])) as string[];
      
      console.log(`Retrieved ${itemNumbers.length} unique item numbers`);
      return itemNumbers.sort();
    } catch (error) {
      console.error("Error in getItemNumbers:", error);
      throw error;
    }
  },

  async getItemDropdown(): Promise<ItemDropdownItem[]> {
    try {
      const response = await HttpService.get("/Help/ItemDropDown");
      if (!response.ok) {
        throw new Error("Failed to fetch item dropdown");
      }
      const data = await HttpService.handleJsonResponse<any[]>(response);
      
      // Map the API response fields to the fields expected by the dropdown
      if (Array.isArray(data)) {
        return data.map(item => ({
          id: item.itemId,
          name: item.itemNo,
          itemCode: item.itemNo
        }));
      }
      return [];
    } catch (error) {
      console.error("Error fetching item dropdown:", error);
      return [];
    }
  }
};
