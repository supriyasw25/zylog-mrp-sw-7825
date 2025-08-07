import { ReasonDto } from "../types/reason";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface ReasonListResponse {
  reasons: ReasonDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ReasonFilters {
  search?: string;
  isActive?: boolean;
}

const API_BASE = "/Reason";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const reasonService = {
  async getReasons(
    page: number = 1,
    limit: number = 10,
    filters: ReasonFilters = {}
  ): Promise<ReasonListResponse> {
    try {
      console.log("Fetching reasons with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowReasonMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch reasons: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch reasons: ${res.status} ${res.statusText}`);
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
        reasons: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getReasons:", error);
      throw error;
    }
  },

  async getReasonByDetails(id: number): Promise<ReasonDto | null> {
    try {
      console.log("Fetching reason details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetReasonByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch reason details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch reason details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ReasonDto>(res);
      console.log("Reason details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getReasonByDetails:", error);
      throw error;
    }
  },

  async addReason(reasonData: Omit<ReasonDto, "reasonId">): Promise<ReasonDto> {
    try {
      console.log("Adding new reason:", reasonData);
      const res = await HttpService.post(`${API_BASE}/AddReasonMaster`, reasonData);
      
      if (!res.ok) {
        console.error(`Failed to add reason: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add reason: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ReasonDto>(res);
      console.log("Reason added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addReason:", error);
      throw error;
    }
  },

  async updateReason(id: number, reasonData: Partial<ReasonDto>): Promise<ReasonDto | null> {
    try {
      console.log("Updating reason with ID:", id, "Data:", reasonData);
      const payload = { ...reasonData, ReasonId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateReasonMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update reason: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update reason: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ReasonDto>(res);
      console.log("Reason updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateReason:", error);
      throw error;
    }
  },

  async deleteReason(id: number): Promise<boolean> {
    try {
      console.log("Deleting reason with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteReasonMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete reason: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete reason: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Reason deletion response:", data);
      return data.status === 200 || data.Status === 200;
    } catch (error) {
      console.error("Error in deleteReason:", error);
      throw error;
    }
  },
};
