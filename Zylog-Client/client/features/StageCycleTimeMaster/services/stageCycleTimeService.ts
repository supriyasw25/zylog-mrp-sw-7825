import { StageCycleTimeDto, StageCycleTimeListResponse, StageCycleTimeFilters } from "../types/stageCycleTime";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

const API_BASE = "/StageCycleTime";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const stageCycleTimeService = {
  async getStageCycleTimes(
    page: number = 1,
    limit: number = 10,
    filters: StageCycleTimeFilters = {}
  ): Promise<StageCycleTimeListResponse> {
    try {
      console.log("Fetching stage cycle times with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.stageName) params.StageName = filters.stageName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowStageCycleTimeMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch stage cycle times: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch stage cycle times: ${res.status} ${res.statusText}`);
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
        stageCycleTimes: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getStageCycleTimes:", error);
      throw error;
    }
  },

  async getStageCycleTimeById(id: number): Promise<StageCycleTimeDto | null> {
    try {
      console.log("Fetching stage cycle time details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowStageCycleTimeMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch stage cycle time details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch stage cycle time details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StageCycleTimeDto>(res);
      console.log("Stage cycle time details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getStageCycleTimeById:", error);
      throw error;
    }
  },

  async addStageCycleTime(stageCycleTimeData: Omit<StageCycleTimeDto, "stageId">): Promise<StageCycleTimeDto> {
    try {
      console.log("Adding new stage cycle time:", stageCycleTimeData);
      const res = await HttpService.post(`${API_BASE}/AddStageCycleTimeMaster`, stageCycleTimeData);
      
      if (!res.ok) {
        console.error(`Failed to add stage cycle time: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add stage cycle time: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StageCycleTimeDto>(res);
      console.log("Stage cycle time added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addStageCycleTime:", error);
      throw error;
    }
  },

  async updateStageCycleTime(id: number, stageCycleTimeData: Partial<StageCycleTimeDto>): Promise<StageCycleTimeDto | null> {
    try {
      console.log("Updating stage cycle time with ID:", id, "Data:", stageCycleTimeData);
      const payload = { ...stageCycleTimeData, StageId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateStageCycleTimeMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update stage cycle time: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update stage cycle time: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<StageCycleTimeDto>(res);
      console.log("Stage cycle time updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateStageCycleTime:", error);
      throw error;
    }
  },

  async deleteStageCycleTime(id: number): Promise<any> {
    try {
      console.log("Deleting stage cycle time with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteStageCycleTimeMasterDetails/${id}`);

      if (!res.ok) {
        console.error(`Failed to delete stage cycle time: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete stage cycle time: ${res.status} ${res.statusText}`);
      }

      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      return data;
    } catch (error) {
      console.error("Error in deleteStageCycleTime:", error);
      throw error;
    }
  },
};
