import { PackingConsumableDto, PackingConsumableListResponse, PackingConsumableFilters } from "../types/packingConsumable";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

const API_BASE = "/PackingConsumable";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const packingConsumableService = {
  async getPackingConsumables(
    page: number = 1,
    limit: number = 10,
    filters: PackingConsumableFilters = {}
  ): Promise<PackingConsumableListResponse> {
    try {
      console.log("Fetching packing consumables with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.consumableNumber) params.ConsumableNumber = filters.consumableNumber;
      if (filters.consumableName) params.ConsumableName = filters.consumableName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowPackingConsumableMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) throw new Error(`Failed to fetch packing consumables: ${res.status} ${res.statusText}`);
      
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
        packingConsumables: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getPackingConsumables:", error);
      throw error;
    }
  },

  async getPackingConsumableById(id: number): Promise<PackingConsumableDto | null> {
    try {
      console.log("Fetching packing consumable details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowPackingConsumableMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch packing consumable details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch packing consumable details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PackingConsumableDto>(res);
      console.log("Packing consumable details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getPackingConsumableById:", error);
      throw error;
    }
  },

  async addPackingConsumable(packingConsumableData: Omit<PackingConsumableDto, "consumbleId">): Promise<PackingConsumableDto> {
    try {
      console.log("Adding new packing consumable:", packingConsumableData);
      const res = await HttpService.post(`${API_BASE}/AddPackingConsumableMaster`, packingConsumableData);
      
      if (!res.ok) {
        console.error(`Failed to add packing consumable: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add packing consumable: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PackingConsumableDto>(res);
      console.log("Packing consumable added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addPackingConsumable:", error);
      throw error;
    }
  },

  async updatePackingConsumable(id: number, packingConsumableData: Partial<PackingConsumableDto>): Promise<PackingConsumableDto | null> {
    try {
      console.log("Updating packing consumable with ID:", id, "Data:", packingConsumableData);
      const payload = { ...packingConsumableData, ConsumbleId: id };
      const res = await HttpService.post(`${API_BASE}/UpdatePackingConsumableMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update packing consumable: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update packing consumable: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<PackingConsumableDto>(res);
      console.log("Packing consumable updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updatePackingConsumable:", error);
      throw error;
    }
  },

  async deletePackingConsumable(id: number): Promise<boolean> {
    try {
      console.log("Deleting packing consumable with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeletePackingConsumableMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete packing consumable: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete packing consumable: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete packing consumable response:", data);
      return data.status === 200 || data.Status === 200;
    } catch (error) {
      console.error("Error in deletePackingConsumable:", error);
      throw error;
    }
  }
};
