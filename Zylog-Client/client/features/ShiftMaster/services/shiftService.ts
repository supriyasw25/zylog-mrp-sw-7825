import { ShiftDto } from "../types/shift";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface ShiftListResponse {
  shifts: ShiftDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ShiftFilters {
  search?: string;
  isActive?: boolean;
}

const API_BASE = "/Shift";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const shiftService = {
  async getShifts(
    page: number = 1,
    limit: number = 10,
    filters: ShiftFilters = {}
  ): Promise<ShiftListResponse> {
    try {
      console.log("Fetching shifts with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowShiftMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch shifts: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch shifts: ${res.status} ${res.statusText}`);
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
        shifts: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getShifts:", error);
      throw error;
    }
  },

  async getShiftByDetails(id: number): Promise<ShiftDto | null> {
    try {
      console.log("Fetching shift details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetShiftByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch shift details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch shift details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ShiftDto>(res);
      console.log("Shift details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getShiftByDetails:", error);
      throw error;
    }
  },

  async addShift(shiftData: Omit<ShiftDto, "shiftId">): Promise<ShiftDto> {
    try {
      console.log("Adding new shift:", shiftData);
      const res = await HttpService.post(`${API_BASE}/AddShiftMaster`, shiftData);
      
      if (!res.ok) {
        console.error(`Failed to add shift: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add shift: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ShiftDto>(res);
      console.log("Shift added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addShift:", error);
      throw error;
    }
  },

  async updateShift(id: number, shiftData: Partial<ShiftDto>): Promise<ShiftDto | null> {
    try {
      console.log("Updating shift with ID:", id, "Data:", shiftData);
      const payload = { ...shiftData, ShiftId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateShiftMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update shift: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update shift: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ShiftDto>(res);
      console.log("Shift updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateShift:", error);
      throw error;
    }
  },

  async deleteShift(id: number): Promise<boolean> {
    try {
      console.log("Deleting shift with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteShiftMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete shift: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete shift: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      return data.Status === 200 || data.status === 200;
    } catch (error) {
      console.error("Error in deleteShift:", error);
      throw error;
    }
  },
};
