import { BranchLocationDto, BranchLocationListResponse, BranchLocationFilters } from "../types/branchLocation";

const API_BASE = "/BranchLocation";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

import HttpService from '../../../services/httpService';
import { BranchDropdownItem, CompanyDropdownItem } from '../types/dropdowns';

export const branchLocationService = {
  async getBranchDropdown(companyId?: number): Promise<BranchDropdownItem[]> {
    try {
      console.log("Fetching branch dropdown data for companyId:", companyId);
      let url = "/Help/BranchDropDown";
      
      if (companyId) {
        url += `?companyId=${companyId}`;
      }
      
      const response = await HttpService.get(url);
      
      if (!response.ok) {
        console.error("Failed to fetch branch dropdown with status:", response.status);
        throw new Error("Failed to fetch branch dropdown");
      }
      
      const data = await HttpService.handleJsonResponse<any[]>(response);
      // Map the API response to the format expected by the dropdown
      const mappedBranches = (data || []).map((branch: any) => ({
        id: branch.brId,
        name: branch.branchName,
        companyId: branch.companyId || 0
      }));
      
      console.log("Branch dropdown data:", mappedBranches);
      return mappedBranches;
    } catch (error) {
      console.error("Error fetching branch dropdown:", error);
      return [];
    }
  },
  
  async getCompanyDropdown(): Promise<CompanyDropdownItem[]> {
    try {
      console.log("Fetching company dropdown data");
      const response = await HttpService.get("/Help/CompanyDropDown");
      
      if (!response.ok) {
        console.error("Failed to fetch company dropdown with status:", response.status);
        throw new Error("Failed to fetch company dropdown");
      }
      
      const data = await HttpService.handleJsonResponse<any[]>(response);
      // Map the API response to the format expected by the dropdown
      const mappedCompanies = (data || []).map((company: any) => ({
        id: company.companyId,
        name: company.companyName
      }));
      
      console.log("Company dropdown data:", mappedCompanies);
      return mappedCompanies;
    } catch (error) {
      console.error("Error fetching company dropdown:", error);
      return [];
    }
  },
  
  exportBranchLocationsToExcel: async function (search?: string): Promise<Blob> {
    try {
      console.log("Exporting branch locations to Excel with search:", search);
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowBranchLocationMasterList?${buildQuery(params)}`;
      
      console.log("Exporting branch locations to Excel from URL:", url);
      // Using fetch for blob response handling as HttpService might not support blob response type
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error(`Failed to export branch locations: ${res.status} ${res.statusText}`);
      }
      
      // Explicitly set the response type to blob with proper Excel MIME type
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const blob = await res.blob();
      
      // Create a new blob with the correct MIME type to ensure proper Excel format
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportBranchLocationsToExcel:", error);
      throw error;
    }
  },

  async getBranchLocations(
    page: number = 1,
    limit: number = 10,
    filters: BranchLocationFilters = {},
    isExcelDownload: boolean = false
  ): Promise<BranchLocationListResponse> {
    try {
      console.log("Fetching branch locations with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
        Isexceldownload: isExcelDownload,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.companyName && filters.companyName !== "all") params.CompanyName = filters.companyName;
      if (filters.branchName && filters.branchName !== "all") params.BranchName = filters.branchName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowBranchLocationMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) throw new Error(`Failed to fetch branch locations: ${res.status} ${res.statusText}`);
      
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
        branchLocations: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getBranchLocations:", error);
      throw error;
    }
  },

  async getBranchLocationById(id: number): Promise<BranchLocationDto | null> {
    try {
      console.log("Fetching branch location details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetBranchLocationByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch branch location details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch branch location details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BranchLocationDto>(res);
      console.log("Branch location details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getBranchLocationById:", error);
      throw error;
    }
  },

  async getBranchLocationByDetails(id: number): Promise<BranchLocationDto | null> {
    try {
      console.log("Fetching branch location details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetBranchLocationByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch branch location details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch branch location details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BranchLocationDto>(res);
      console.log("Branch location details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getBranchLocationByDetails:", error);
      throw error;
    }
  },

  async addBranchLocation(branchLocationData: Omit<BranchLocationDto, "branchLocationId">): Promise<BranchLocationDto> {
    try {
      console.log("Adding new branch location:", branchLocationData);
      const res = await HttpService.post(`${API_BASE}/AddBranchLocationMaster`, branchLocationData);
      
      if (!res.ok) {
        console.error(`Failed to add branch location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add branch location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BranchLocationDto>(res);
      console.log("Branch location added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addBranchLocation:", error);
      throw error;
    }
  },

  async updateBranchLocation(id: number, branchLocationData: Partial<BranchLocationDto>): Promise<BranchLocationDto | null> {
    try {
      console.log("Updating branch location with ID:", id, "Data:", branchLocationData);
      const payload = { ...branchLocationData, BranchLocationId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateBranchLocationMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update branch location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update branch location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<BranchLocationDto>(res);
      console.log("Branch location updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateBranchLocation:", error);
      throw error;
    }
  },

  async deleteBranchLocation(id: number): Promise<{ success: boolean; message: string }> {
    try {
      console.log("Deleting branch location with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteBranchLocationMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete branch location: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete branch location: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete branch location response:", data);
      return {
        success: data.status === 200,
        message: data.message || "Branch location deleted successfully"
      };
    } catch (error) {
      console.error("Error in deleteBranchLocation:", error);
      throw error;
    }
  },

  async getCompaniesAndBranches(): Promise<{ companies: string[], branches: string[] }> {
    try {
      console.log("Fetching all companies and branches");
      const url = `${API_BASE}/ShowBranchLocationMasterList?PageNumber=1&PageSize=1000`;
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch companies and branches: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch companies and branches: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      const branchLocations = data.items || data || [];
      const companies = Array.from(new Set(branchLocations.map((bl: any) => bl.companyName || bl.CompanyName).filter(Boolean))) as string[];
      const branches = Array.from(new Set(branchLocations.map((bl: any) => bl.branchName || bl.BranchName).filter(Boolean))) as string[];
      
      console.log(`Retrieved ${companies.length} unique companies and ${branches.length} unique branches`);
      return { companies: companies.sort(), branches: branches.sort() };
    } catch (error) {
      console.error("Error in getCompaniesAndBranches:", error);
      throw error;
    }
  }
};
