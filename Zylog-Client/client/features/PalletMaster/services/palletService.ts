import { PalletDto, PalletListResponse, PalletFilters } from "../types/pallet";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

const API_BASE = "/Pallet";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const palletService = {
  async getPallets(
    page: number = 1,
    limit: number = 10,
    filters: PalletFilters = {}
  ): Promise<PalletListResponse> {
    try {
      console.log("Fetching pallets with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.palletNumber) params.PalletNumber = filters.palletNumber;
      if (filters.palletName) params.PalletName = filters.palletName;
      if (filters.status) params.Status = filters.status;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowPalletMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch pallets: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch pallets: ${res.status} ${res.statusText}`);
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
        pallets: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getPallets:", error);
      throw error;
    }
  },

  async getPalletById(id: number): Promise<PalletDto | null> {
    try {
      console.log("Fetching pallet details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetPalletByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch pallet details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch pallet details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PalletDto>(res);
      console.log("Pallet details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getPalletById:", error);
      throw error;
    }
  },

  async addPallet(palletData: Omit<PalletDto, "palletId">): Promise<PalletDto> {
    try {
      console.log("Adding new pallet:", palletData);
      const res = await HttpService.post(`${API_BASE}/AddPalletMaster`, palletData);
      
      if (!res.ok) {
        console.error(`Failed to add pallet: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add pallet: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PalletDto>(res);
      console.log("Pallet added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addPallet:", error);
      throw error;
    }
  },

  async updatePallet(id: number, palletData: Partial<PalletDto>): Promise<PalletDto | null> {
    try {
      console.log("Updating pallet with ID:", id, "Data:", palletData);
      const payload = { ...palletData, PalletId: id };
      const res = await HttpService.post(`${API_BASE}/UpdatePalletMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update pallet: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update pallet: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PalletDto>(res);
      console.log("Pallet updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updatePallet:", error);
      throw error;
    }
  },

  async deletePallet(id: number): Promise<boolean> {
    try {
      console.log("Deleting pallet with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeletePalletMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete pallet: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete pallet: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Pallet deletion response:", data);
      return data.status === 200 || data.Status === 200;
    } catch (error) {
      console.error("Error in deletePallet:", error);
      throw error;
    }
  },
};
