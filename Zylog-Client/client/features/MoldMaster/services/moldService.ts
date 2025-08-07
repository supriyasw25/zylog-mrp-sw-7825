import { MoldDto, MoldListResponse, MoldFilters } from "../types/mold";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

const API_BASE = "/Mold";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const moldService = {
  async getMolds(
    page: number = 1,
    limit: number = 10,
    filters: MoldFilters = {}
  ): Promise<MoldListResponse> {
    try {
      console.log("Fetching molds with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.moldNumber) params.MoldNumber = filters.moldNumber;
      if (filters.moldName) params.MoldName = filters.moldName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowMoldMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch molds: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch molds: ${res.status} ${res.statusText}`);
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
        molds: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getMolds:", error);
      throw error;
    }
  },

  async getMoldById(id: number): Promise<MoldDto | null> {
    try {
      console.log("Fetching mold details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetMoldByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch mold details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch mold details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MoldDto>(res);
      console.log("Mold details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getMoldById:", error);
      throw error;
    }
  },

  async addMold(moldData: Omit<MoldDto, "moldId">): Promise<MoldDto> {
    try {
      console.log("Adding new mold:", moldData);
      const res = await HttpService.post(`${API_BASE}/AddMoldMaster`, moldData);
      
      if (!res.ok) {
        console.error(`Failed to add mold: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add mold: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MoldDto>(res);
      console.log("Mold added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addMold:", error);
      throw error;
    }
  },

  async updateMold(id: number, moldData: Partial<MoldDto>): Promise<MoldDto | null> {
    try {
      console.log("Updating mold with ID:", id, "Data:", moldData);
      const payload = { ...moldData, MoldId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateMoldMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update mold: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update mold: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MoldDto>(res);
      console.log("Mold updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateMold:", error);
      throw error;
    }
  },

  async deleteMold(id: number): Promise<boolean> {
    try {
      console.log("Deleting mold with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteMoldMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete mold: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete mold: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Mold deletion response:", data);
      return data.Status === 200;
    } catch (error) {
      console.error("Error in deleteMold:", error);
      throw error;
    }
  },
};
