import { StandardNestingDto } from "../types/standardNesting";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface StandardNestingListResponse {
  standardNestings: StandardNestingDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StandardNestingFilters {
  search?: string;
  pattenName?: string;
  itemName?: string;
  pattenType?: string;
  isActive?: boolean;
}

const API_BASE = "/StandardNesting";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const standardNestingService = {
  async getStandardNestings(
    page: number = 1,
    limit: number = 10,
    filters: StandardNestingFilters = {}
  ): Promise<StandardNestingListResponse> {
    try {
      console.log("Fetching standard nestings with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.pattenName) params.PattenName = filters.pattenName;
      if (filters.itemName) params.ItemName = filters.itemName;
      if (filters.pattenType) params.PattenType = filters.pattenType;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowStandardNestingList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch standard nestings: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch standard nestings: ${res.status} ${res.statusText}`);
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
        standardNestings: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getStandardNestings:", error);
      throw error;
    }
  },

  async getStandardNestingById(id: number): Promise<StandardNestingDto | null> {
    try {
      console.log("Fetching standard nesting details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetNestingById/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch standard nesting details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch standard nesting details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StandardNestingDto>(res);
      console.log("Standard nesting details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getStandardNestingById:", error);
      throw error;
    }
  },

  async addStandardNesting(standardNestingData: Omit<StandardNestingDto, "nestingId">): Promise<StandardNestingDto> {
    try {
      console.log("Adding new standard nesting:", standardNestingData);
      const res = await HttpService.post(`${API_BASE}/AddStandardNesting`, standardNestingData);
      
      if (!res.ok) {
        console.error(`Failed to add standard nesting: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add standard nesting: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StandardNestingDto>(res);
      console.log("Standard nesting added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addStandardNesting:", error);
      throw error;
    }
  },

  async updateStandardNesting(id: number, standardNestingData: Partial<StandardNestingDto>): Promise<StandardNestingDto | null> {
    try {
      console.log("Updating standard nesting with ID:", id, "Data:", standardNestingData);
      const payload = { ...standardNestingData, NestingId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateStandardNesting`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update standard nesting: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update standard nesting: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StandardNestingDto>(res);
      console.log("Standard nesting updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateStandardNesting:", error);
      throw error;
    }
  },

  async deleteStandardNesting(id: number): Promise<boolean> {
    try {
      console.log("Deleting standard nesting with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteStandardNesting/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete standard nesting: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete standard nesting: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Standard nesting deletion response:", data);
      return data.Status === 200;
    } catch (error) {
      console.error("Error in deleteStandardNesting:", error);
      throw error;
    }
  },
};
