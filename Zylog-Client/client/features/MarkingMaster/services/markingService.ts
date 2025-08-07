import { MarkingDto, MarkingFilters } from "../types/marking";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface MarkingListResponse {
  markings: MarkingDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const API_BASE = "/Marking";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const markingService = {
  async getMarkings(
    page: number = 1,
    limit: number = 10,
    filters: MarkingFilters = {}
  ): Promise<MarkingListResponse> {
    try {
      console.log("Fetching markings with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.markingName) params.MarkingName = filters.markingName;
      if (filters.markingType) params.MarkingType = filters.markingType;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowMarkingMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch markings: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch markings: ${res.status} ${res.statusText}`);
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
        markings: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getMarkings:", error);
      throw error;
    }
  },

  async getMarkingById(id: number): Promise<MarkingDto | null> {
    try {
      console.log("Fetching marking details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowMarkingMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch marking details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch marking details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MarkingDto>(res);
      console.log("Marking details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getMarkingById:", error);
      throw error;
    }
  },

  async addMarking(markingData: Omit<MarkingDto, "markingId" | "createdDate" | "updateDate">): Promise<MarkingDto> {
    try {
      console.log("Adding new marking:", markingData);
      const res = await HttpService.post(`${API_BASE}/AddMarkingMaster`, markingData);
      
      if (!res.ok) {
        console.error(`Failed to add marking: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add marking: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MarkingDto>(res);
      console.log("Marking added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addMarking:", error);
      throw error;
    }
  },

  async updateMarking(id: number, markingData: Partial<MarkingDto>): Promise<MarkingDto | null> {
    try {
      console.log("Updating marking with ID:", id, "Data:", markingData);
      const payload = { ...markingData, MarkingId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateMarkingMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update marking: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update marking: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MarkingDto>(res);
      console.log("Marking updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateMarking:", error);
      throw error;
    }
  },

  async deleteMarking(id: number): Promise<boolean> {
    try {
      console.log("Deleting marking with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteMarkingMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete marking: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete marking: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Marking deletion response:", data);
      return data.Status === 200;
    } catch (error) {
      console.error("Error in deleteMarking:", error);
      throw error;
    }
  },
};
