import { PMChecklistHeaderDto, PMChecklistHeaderListResponse, PMChecklistHeaderFilters } from "../types/pmChecklistHeader";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

const API_BASE = "/PMChecklistHeader";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const pmChecklistHeaderService = {
  async getPMChecklistHeaders(
    page: number = 1,
    limit: number = 10,
    filters: PMChecklistHeaderFilters = {}
  ): Promise<PMChecklistHeaderListResponse> {
    try {
      console.log("Fetching PM checklist headers with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.checklistNumber) params.ChecklistNumber = filters.checklistNumber;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowPMChecklistHeaderList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch PM checklist headers: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch PM checklist headers: ${res.status} ${res.statusText}`);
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
        pmChecklistHeaders: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getPMChecklistHeaders:", error);
      throw error;
    }
  },

  async getPMChecklistHeaderById(id: number): Promise<PMChecklistHeaderDto | null> {
    try {
      console.log("Fetching PM checklist header details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowPMChecklistHeaderDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch PM checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch PM checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PMChecklistHeaderDto>(res);
      console.log("PM checklist header details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getPMChecklistHeaderById:", error);
      throw error;
    }
  },

  async addPMChecklistHeader(pmChecklistHeaderData: Omit<PMChecklistHeaderDto, "pmChecklistId">): Promise<PMChecklistHeaderDto> {
    try {
      console.log("Adding new PM checklist header:", pmChecklistHeaderData);
      const res = await HttpService.post(`${API_BASE}/AddPMChecklistHeader`, pmChecklistHeaderData);
      
      if (!res.ok) {
        console.error(`Failed to add PM checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add PM checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PMChecklistHeaderDto>(res);
      console.log("PM checklist header added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addPMChecklistHeader:", error);
      throw error;
    }
  },

  async updatePMChecklistHeader(id: number, pmChecklistHeaderData: Partial<PMChecklistHeaderDto>): Promise<PMChecklistHeaderDto | null> {
    try {
      console.log("Updating PM checklist header with ID:", id, "Data:", pmChecklistHeaderData);
      const payload = { ...pmChecklistHeaderData, PmChecklistId: id };
      const res = await HttpService.post(`${API_BASE}/UpdatePMChecklistHeader`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update PM checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update PM checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PMChecklistHeaderDto>(res);
      console.log("PM checklist header updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updatePMChecklistHeader:", error);
      throw error;
    }
  },

  async deletePMChecklistHeader(id: number): Promise<boolean> {
    try {
      console.log("Deleting PM checklist header with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeletePMChecklistHeader/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete PM checklist header: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete PM checklist header: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("PM checklist header deletion response:", data);
      return data.status === 200 || data.Status === 200;
    } catch (error) {
      console.error("Error in deletePMChecklistHeader:", error);
      throw error;
    }
  },
};
