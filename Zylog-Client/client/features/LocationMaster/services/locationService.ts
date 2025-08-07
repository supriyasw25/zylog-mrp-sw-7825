import { LocationDto } from "../types/location";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface LocationListResponse {
  locations: LocationDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface LocationFilters {
  search?: string;
  city?: string;
  country_Region?: string;
  isActive?: boolean;
}

const API_BASE = "/Location";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const locationService = {
  exportLocationsToExcel: async function (search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowLocationMasterList?${buildQuery(params)}`;
      
      console.log("Exporting locations to Excel from URL:", url);
      // Using fetch for blob response handling as it provides better control for this specific case
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          ...AuthService.getAuthHeaders(),
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error("Failed to export locations");
      }
      
      // Explicitly set the response type to blob with proper Excel MIME type
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const blob = await res.blob();
      
      // Create a new blob with the correct MIME type to ensure proper Excel format
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportLocationsToExcel:", error);
      throw error;
    }
  },
  
  importLocationsFromExcel: async function (file: File): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      // Validate file type
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        return {
          success: false,
          message: "Invalid file format. Please upload an Excel file (.xlsx or .xls)"
        };
      }
      
      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        return {
          success: false,
          message: "File size exceeds the limit of 5MB"
        };
      }
      
      console.log("Importing locations from Excel file:", file.name);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const url = `${API_BASE}/ImportLocationExcel`;
      console.log("Uploading Excel file to:", url);
      
      // Using HttpService for FormData upload
      const res = await HttpService.post(url, formData);
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Import response:", data);
      
      if (!res.ok) {
        console.error("Import failed with status:", res.status);
        return {
          success: false,
          message: data.message || `Import failed with status: ${res.status}`
        };
      }
      
      return {
        success: true,
        message: "Locations imported successfully",
        data
      };
    } catch (error) {
      console.error("Error importing locations:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import locations"
      };
    }
  },
  
  async getLocations(
    page: number = 1,
    limit: number = 10,
    filters: LocationFilters = {}
  ): Promise<LocationListResponse> {
    try {
      console.log("Fetching locations with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.city && filters.city !== "all") params.City = filters.city;
      if (filters.country_Region && filters.country_Region !== "all") 
        params.Country_Region = filters.country_Region;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowLocationMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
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
        locations: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getLocations:", error);
      throw error;
    }
  },

  async getLocationById(id: number): Promise<LocationDto | null> {
    try {
      console.log("Fetching location details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/ShowLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch location details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch location details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<LocationDto>(res);
      console.log("Location details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getLocationById:", error);
      throw error;
    }
  },

  async addLocation(locationData: Omit<LocationDto, "locationId">): Promise<LocationDto> {
    try {
      console.log("Adding new location:", locationData);
      const res = await HttpService.post(`${API_BASE}/AddLocationMaster`, locationData);
      
      if (!res.ok) {
        console.error(`Failed to add location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<LocationDto>(res);
      console.log("Location added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addLocation:", error);
      throw error;
    }
  },

  async updateLocation(id: number, locationData: Partial<LocationDto>): Promise<LocationDto | null> {
    try {
      console.log("Updating location with ID:", id, "Data:", locationData);
      const res = await HttpService.post(`${API_BASE}/UpdateLocationMasterDetails`, {
        ...locationData, 
        LocationId: id
      });
      
      if (!res.ok) {
        console.error(`Failed to update location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<LocationDto>(res);
      console.log("Location updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateLocation:", error);
      throw error;
    }
  },

  async deleteLocation(id: number): Promise<boolean> {
    try {
      console.log("Deleting location with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      // Check both possible status field names and values
      return data.status === 200 || data.Status === 200 || data.status === "200" || data.Status === "200";
    } catch (error) {
      console.error("Error in deleteLocation:", error);
      throw error;
    }
  },
};
