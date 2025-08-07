import { ItemLocationDto, ItemLocationListResponse, ItemLocationFilters } from "../types/itemLocation";
import HttpService from "../../../services/httpService";

const API_BASE = "/ItemLocation";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const itemLocationService = {
  exportItemLocationsToExcel: async function (search?: string): Promise<Blob> {
    try {
      console.log("Exporting item locations to Excel with search:", search);
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${HttpService.baseURL}${API_BASE}/ShowItemLocationMasterList?${buildQuery(params)}`;
      
      console.log("Exporting item locations to Excel from URL:", url);
      // Using fetch for blob response as HttpService might not support blob response type
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error(`Failed to export item locations: ${res.status} ${res.statusText}`);
      }
      
      // Explicitly set the response type to blob with proper Excel MIME type
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const blob = await res.blob();
      
      // Create a new blob with the correct MIME type to ensure proper Excel format
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportItemLocationsToExcel:", error);
      throw error;
    }
  },

  async getItemLocations(
    page: number = 1,
    limit: number = 10,
    filters: ItemLocationFilters = {},
    isExcelDownload: boolean = false
  ): Promise<ItemLocationListResponse> {
    try {
      console.log("Fetching item locations with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
        Isexceldownload: isExcelDownload,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.locationName && filters.locationName !== "all") params.LocationName = filters.locationName;
      if (filters.itemName && filters.itemName !== "all") params.ItemName = filters.itemName;
      if (filters.companyName && filters.companyName !== "all") params.CompanyName = filters.companyName;
      if (filters.branchName && filters.branchName !== "all") params.BranchName = filters.branchName;
      if (filters.locationType && filters.locationType !== "all") params.LocationType = filters.locationType;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowItemLocationMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch item locations: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch item locations: ${res.status} ${res.statusText}`);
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
        itemLocations: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getItemLocations:", error);
      throw error;
    }
  },

  async getItemLocationById(id: number): Promise<ItemLocationDto | null> {
    try {
      console.log("Fetching item location details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetItemLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch item location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch item location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemLocationDto>(res);
      console.log("Item location details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getItemLocationById:", error);
      throw error;
    }
  },

  async getItemLocationByDetails(id: number): Promise<ItemLocationDto | null> {
    try {
      console.log("Fetching item location detailed info for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetItemLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch item location details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch item location details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemLocationDto>(res);
      console.log("Item location detailed info retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getItemLocationByDetails:", error);
      throw error;
    }
  },

  async addItemLocation(itemLocationData: Omit<ItemLocationDto, "itemLocationID">): Promise<ItemLocationDto> {
    try {
      console.log("Adding new item location:", itemLocationData);
      const res = await HttpService.post(`${API_BASE}/AddItemLocationMaster`, itemLocationData);
      
      if (!res.ok) {
        console.error(`Failed to add item location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add item location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemLocationDto>(res);
      console.log("Item location added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addItemLocation:", error);
      throw error;
    }
  },

  async updateItemLocation(id: number, itemLocationData: Partial<ItemLocationDto>): Promise<ItemLocationDto | null> {
    try {
      console.log("Updating item location with ID:", id, "Data:", itemLocationData);
      const res = await HttpService.post(`${API_BASE}/UpdateItemLocationMasterDetails`, { ...itemLocationData, ItemLocationID: id });
      
      if (!res.ok) {
        console.error(`Failed to update item location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update item location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<ItemLocationDto>(res);
      console.log("Item location updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateItemLocation:", error);
      throw error;
    }
  },

  async deleteItemLocation(id: number): Promise<boolean> {
    try {
      console.log("Deleting item location with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteItemLocationMasterDetails/${id}`, {});
      
      if (!res.ok) {
        console.error(`Failed to delete item location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete item location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      return data.status === 200;
    } catch (error) {
      console.error("Error in deleteItemLocation:", error);
      throw error;
    }
  },

  async getCompanies(): Promise<{ id: string; companyName: string }[]> {
    try {
      console.log("Fetching companies list");
      const params = { PageNumber: 1, PageSize: 1000 };
      const url = `${HttpService.baseURL}/Company/ShowCompanyMasterList?${buildQuery(params)}`;
      console.log("Company fetch URL:", url);
      
      const res = await HttpService.get(url);
      if (!res.ok) {
        console.error(`Failed to fetch companies: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch companies: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log(`Retrieved ${(data.items || data || []).length} companies`);
      
      return (data.items || data || []).map((company: any) => ({
        id: (company.id || company.companyId).toString(),
        companyName: company.companyName
      }));
    } catch (error) {
      console.error("Error in getCompanies:", error);
      throw error;
    }
  },

  async getBranches(companyId?: string): Promise<{ id: string; brId: string; branchName: string; companyId: string }[]> {
    try {
      console.log("Fetching branches list for companyId:", companyId || "all");
      const params: Record<string, any> = { PageNumber: 1, PageSize: 1000 };
      if (companyId) params.CompanyId = companyId;

      const url = `${HttpService.baseURL}/Branch/ShowBranchMasterList?${buildQuery(params)}`;
      console.log("Branch fetch URL:", url);

      const res = await HttpService.get(url);
      if (!res.ok) {
        console.error(`Failed to fetch branches: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch branches: ${res.status} ${res.statusText}`);
      }

      const data = await HttpService.handleJsonResponse<any>(res);
      const items = data.items || data || [];
      console.log("Raw branch data received:", items);

      const mappedBranches = items.map((branch: any) => {
        const mapped = {
          id: (branch.brId || branch.id || branch.branchId).toString(),
          brId: (branch.brId || branch.id || branch.branchId).toString(),
          branchName: branch.branchName || "",
          companyId: (branch.companyId || "").toString()
        };
        console.log("Mapped branch:", mapped);
        return mapped;
      });

      console.log("Final mapped branches:", mappedBranches);
      return mappedBranches;
    } catch (error) {
      console.error("Error in getBranches:", error);
      throw error;
    }
  },

  async getItems(): Promise<{ id: string; itemNo: string }[]> {
    try {
      console.log("Fetching items list from Help/ItemDropDown");
      const url = `${HttpService.baseURL}/Help/ItemDropDown`;
      console.log("Item fetch URL:", url);
      
      const res = await HttpService.get(url);
      if (!res.ok) {
        console.error(`Failed to fetch items: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch items: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Raw items data:", data);
      
      if (!Array.isArray(data)) {
        console.error("Items data is not an array:", data);
        return [];
      }
      
      const mappedItems = data.map((item: any) => {
        const mappedItem = {
          id: item.itemId?.toString() || item.id?.toString() || "0",
          itemNo: item.itemNo || "Unknown Item"
        };
        console.log("Mapped item:", mappedItem);
        return mappedItem;
      });
      
      console.log("Final mapped items:", mappedItems);
      return mappedItems;
    } catch (error) {
      console.error("Error in getItems:", error);
      throw error;
    }
  },

  async getLocationTypes(): Promise<string[]> {
    // Static location types - can be made dynamic if needed
    return [
      "Warehouse",
      "Store",
      "Distribution Center",
      "Manufacturing Floor",
      "Storage Room",
      "Cold Storage",
      "Outdoor Yard",
      "Dock",
      "Office",
      "Other"
    ];
  },

  async getFilterOptions(): Promise<{ 
    companies: string[], 
    branches: string[], 
    items: string[], 
    locationTypes: string[], 
    locationNames: string[] 
  }> {
    try {
      console.log("Fetching filter options for item locations");
      const url = `${API_BASE}/ShowItemLocationMasterList?PageNumber=1&PageSize=1000`;
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch filter options: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch filter options: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      const itemLocations = data.items || data || [];
      console.log(`Processing ${itemLocations.length} item locations for filter options`);
      
      const companies = Array.from(new Set(itemLocations.map((il: any) => il.companyName || il.CompanyName).filter(Boolean))) as string[];
      const branches = Array.from(new Set(itemLocations.map((il: any) => il.branchName || il.BranchName).filter(Boolean))) as string[];
      const items = Array.from(new Set(itemLocations.map((il: any) => il.itemName || il.ItemName).filter(Boolean))) as string[];
      const locationTypes = Array.from(new Set(itemLocations.map((il: any) => il.locationType || il.LocationType).filter(Boolean))) as string[];
      const locationNames = Array.from(new Set(itemLocations.map((il: any) => il.locationName || il.LocationName).filter(Boolean))) as string[];
      
      console.log("Filter options extracted:", {
        companies: companies.length,
        branches: branches.length,
        items: items.length,
        locationTypes: locationTypes.length,
        locationNames: locationNames.length
      });
      
      return { 
        companies: companies.sort(), 
        branches: branches.sort(), 
        items: items.sort(), 
        locationTypes: locationTypes.sort(), 
        locationNames: locationNames.sort() 
      };
    } catch (error) {
      console.error("Error in getFilterOptions:", error);
      throw error;
    }
  },
};
