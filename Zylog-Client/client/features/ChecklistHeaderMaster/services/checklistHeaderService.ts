import { QualityChecklistHeaderDto, ChecklistHeaderListResponse, ChecklistHeaderFilters } from "../types/checklistHeader";
import HttpService from "../../../services/httpService";

const API_BASE = "/ChecklistHeader";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const checklistHeaderService = {
  async getChecklistHeaders(
    page: number = 1,
    limit: number = 10,
    filters: ChecklistHeaderFilters = {}
  ): Promise<ChecklistHeaderListResponse> {
    try {
      console.log("Fetching checklist headers with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowChecklistHeaderList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch checklist headers: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch checklist headers: ${res.status} ${res.statusText}`);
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
        checklistHeaders: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getChecklistHeaders:", error);
      throw error;
    }
  },

  async getChecklistHeaderById(id: number): Promise<QualityChecklistHeaderDto | null> {
    try {
      console.log("Fetching checklist header details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowChecklistHeaderDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch checklist header details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch checklist header details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<QualityChecklistHeaderDto>(res);
      console.log("Checklist header details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getChecklistHeaderById:", error);
      throw error;
    }
  },

  async addChecklistHeader(checklistHeaderData: Omit<QualityChecklistHeaderDto, "checklistHeaderId">): Promise<QualityChecklistHeaderDto> {
    try {
      console.log("Adding new checklist header:", checklistHeaderData);
      const res = await HttpService.post(`${API_BASE}/AddChecklistHeader`, checklistHeaderData);
      
      if (!res.ok) {
        console.error(`Failed to add checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<QualityChecklistHeaderDto>(res);
      console.log("Checklist header added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addChecklistHeader:", error);
      throw error;
    }
  },

  async updateChecklistHeader(id: number, checklistHeaderData: Partial<QualityChecklistHeaderDto>): Promise<QualityChecklistHeaderDto | null> {
    try {
      console.log("Updating checklist header with ID:", id, "Data:", checklistHeaderData);
      const payload = { ...checklistHeaderData, ChecklistHeaderId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateChecklistHeader`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<QualityChecklistHeaderDto>(res);
      console.log("Checklist header updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateChecklistHeader:", error);
      throw error;
    }
  },

  async deleteChecklistHeader(id: number): Promise<boolean> {
    try {
      console.log("Deleting checklist header with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteChecklistHeader/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      return data.status === 200;
    } catch (error) {
      console.error("Error in deleteChecklistHeader:", error);
      throw error;
    }
  },
};
