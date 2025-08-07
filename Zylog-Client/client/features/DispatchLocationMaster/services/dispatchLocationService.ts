import { DispatchLocationDto } from "../types/dispatchLocation";
import HttpService from "../../../services/httpService";

export interface DispatchLocationListResponse {
  dispatchLocations: DispatchLocationDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DispatchLocationFilters {
  search?: string;
  dispatchlocationType?: string;
  isActive?: boolean;
}

const API_BASE = "/DispatchLocation";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const dispatchLocationService = {
  async getDispatchLocations(
    page: number = 1,
    limit: number = 10,
    filters: DispatchLocationFilters = {}
  ): Promise<DispatchLocationListResponse> {
    try {
      console.log("Fetching dispatch locations with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.dispatchlocationType && filters.dispatchlocationType !== "all") 
        params.DispatchlocationType = filters.dispatchlocationType;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowDispatchLocationMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) throw new Error(`Failed to fetch dispatch locations: ${res.status} ${res.statusText}`);
      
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
        dispatchLocations: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getDispatchLocations:", error);
      throw error;
    }
  },

  async getDispatchLocationById(id: number): Promise<DispatchLocationDto | null> {
    try {
      console.log("Fetching dispatch location details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowDispatchLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch dispatch location details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch dispatch location details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<DispatchLocationDto>(res);
      console.log("Dispatch location details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getDispatchLocationById:", error);
      throw error;
    }
  },

  async addDispatchLocation(dispatchLocationData: Omit<DispatchLocationDto, "dispatchLocationId">): Promise<DispatchLocationDto> {
    try {
      console.log("Adding new dispatch location:", dispatchLocationData);
      const res = await HttpService.post(`${API_BASE}/AddDispatchLocationMaster`, dispatchLocationData);
      
      if (!res.ok) {
        console.error(`Failed to add dispatch location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add dispatch location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<DispatchLocationDto>(res);
      console.log("Dispatch location added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addDispatchLocation:", error);
      throw error;
    }
  },

  async updateDispatchLocation(id: number, dispatchLocationData: Partial<DispatchLocationDto>): Promise<DispatchLocationDto | null> {
    try {
      console.log("Updating dispatch location with ID:", id, "Data:", dispatchLocationData);
      const res = await HttpService.post(`${API_BASE}/UpdateDispatchLocationMasterDetails`, { ...dispatchLocationData, DispatchLocationId: id });
      
      if (!res.ok) {
        console.error(`Failed to update dispatch location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update dispatch location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<DispatchLocationDto>(res);
      console.log("Dispatch location updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateDispatchLocation:", error);
      throw error;
    }
  },

 async deleteDispatchLocation(id: number): Promise<boolean> {
  try {
    console.log("Deleting dispatch location with ID:", id);

    const res = await HttpService.post(`${API_BASE}/DeleteDispatchLocationMasterDetails/${id}`, {});

    if (!res.ok) {
      console.error(`Failed to delete dispatch location: ${res.status} ${res.statusText}`);
      throw new Error(`Failed to delete dispatch location: ${res.status} ${res.statusText}`);
    }

    const data = await HttpService.handleJsonResponse<any>(res);
    console.log("Delete operation response:", data);

    // ✅ Validate API response status
    if (data.status !== 200) {
      throw new Error(data.Message || "Failed to delete dispatch location.");
    }

    return true; // API returned Status === 200
  } catch (error) {
    console.error("Error in deleteDispatchLocation:", error);
    throw error;
  }
},
};
