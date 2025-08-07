import { Branch } from "../types/branch";
import { Company } from "../../CompanyMaster/types/company";
import { CompanyDropdownItem } from "../types/companyDropdown";
import { companyService } from "../../CompanyMaster/services/companyService";
import HttpService from '../../../services/httpService';

export interface BranchListResponse {
  branches: Branch[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BranchFilters {
  search?: string;
  companyId?: string;
  status?: string;
}

const API_BASE = "/Branch";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const branchService = {
  getBranchDropdown: async function(): Promise<Branch[]> {
       try {
        let url = "/Branch/ShowBranchMasterList";
 

      const response = await HttpService.get(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch branch dropdown: ${response.status}`);
      }
      const data = await HttpService.handleJsonResponse<any[]>(response);
      console.log("Branch dropdown data retrieved:", data);
      console.log('Raw branch data:', data);
      return data.map((branch: any) => ({
        brId: branch.brId,
        branchName: branch.branchName,
        companyId: branch.companyId,
        status: branch.status || "active",
        createdAt: branch.createdAt || new Date().toISOString()
      }));
    } catch (error) {
      console.error("Error in getBranchDropdown:", error);
      throw error;
    }
  },

  exportBranchesToExcel: async function (search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${HttpService.baseURL}${API_BASE}/ShowBranchMasterList?${buildQuery(params)}`;
      
      console.log("Exporting branches to Excel from URL:", url);
      // Using fetch for blob response as HttpService might not support blob response type
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error("Failed to export branches");
      }
      
      // Explicitly set the response type to blob with proper Excel MIME type
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const blob = await res.blob();
      
      // Create a new blob with the correct MIME type to ensure proper Excel format
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportBranchesToExcel:", error);
      throw error;
    }
  },
  
  importBranchesFromExcel: async function (file: File, companyId?: string): Promise<{ success: boolean; message: string; data?: any }> {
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
      console.log("Importing branches from Excel file:", file.name, "for company:", companyId);
      const formData = new FormData();
      formData.append('file', file);
      // if (companyId) {
      //   formData.append('companyId', companyId);
      // }
      const url = `${HttpService.baseURL}${API_BASE}/ImportBranchExcel/${companyId}`;
      console.log("Uploading Excel file to:", url);
      // Using fetch for FormData uploads
      const res = await fetch(url, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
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
        message: "Branches imported successfully",
        data
      };
    } catch (error) {
      console.error("Error importing branches:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import branches"
      };
    }
  },
  async getBranches(page: number = 1, limit: number = 10, filters: BranchFilters = {}): Promise<BranchListResponse> {
    const params: Record<string, any> = {
      PageNumber: page,
      PageSize: limit,
    };
    
    console.log("API Request params:", { page, limit, filters });
    
    if (filters.search) params.Search = filters.search;
    if (filters.companyId && filters.companyId !== "all") params.CompanyId = filters.companyId;
    if (filters.status && filters.status !== "all") params.Status = filters.status;
    
    const url = `${API_BASE}/ShowBranchMasterList?${buildQuery(params)}`;
    console.log("Fetching branches from URL:", url);
    
    const res = await HttpService.get(url);
    if (!res.ok) throw new Error("Failed to fetch branches");
    
    // Check for pagination info in headers first
    const paginationHeader = res.headers.get('X-Pagination') || 
                            res.headers.get('Pagination') || 
                            res.headers.get('x-pagination') ||
                            res.headers.get('pagination');
    let headerPagination = null;
    
    if (paginationHeader) {
      try {
        headerPagination = JSON.parse(paginationHeader);
        console.log("Pagination header found:", headerPagination);
      } catch (e) {
        console.error("Failed to parse pagination header:", e);
      }
    } else {
      // Log all available headers for debugging
      console.log("Available headers:", 
        [...new Set(res.headers.entries())].reduce((obj, [key, val]) => {
          obj[key] = val;
          return obj;
        }, {} as Record<string, string>)
      );
    }
    
    const data = await HttpService.handleJsonResponse<any>(res);
    console.log("API Response:", data);

    // Extract pagination info from response headers if available, otherwise fall back to body
    const total = headerPagination?.totalItems || data.totalItems || data.total || 0;
    const pageNum = headerPagination?.currentPage || data.currentPage || data.page || page;
    const pageSize = headerPagination?.itemsPerPage || data.itemsPerPage || data.pageSize || limit;
    const totalPages = headerPagination?.totalPages || data.totalPages || Math.ceil(total / pageSize);
    
    console.log("Final pagination info:", { total, pageNum, pageSize, totalPages });

    return {
      branches: data.items || data || [],
      total,
      page: pageNum,
      limit: pageSize,
      totalPages,
    };
  },

  async getBranchById(id: string | number): Promise<Branch | null> {
    if (!id) {
      console.error("No branch ID provided");
      return null;
    }
    
    const url = `${API_BASE}/ShowBranchMasterDetails/${id}`;
    console.log("Fetching branch details from:", url);
    
    try {
      const res = await HttpService.get(url);
      if (!res.ok) {
        const errorText = await res.text();
        console.error(`Failed to fetch branch: ${res.status} ${res.statusText}`, errorText);
        throw new Error("Failed to fetch branch details");
      }
      
      const data = await HttpService.handleJsonResponse<Branch>(res);
      console.log("Branch details received:", data);
      return data;
    } catch (error) {
      console.error("Error fetching branch details:", error);
      throw error;
    }
  },

  async addBranch(branchData: Omit<Branch, "id" | "branchId" | "brId" | "createdAt" | "updatedAt">): Promise<Branch> {
    console.log("Adding new branch:", branchData);
    
    const res = await HttpService.post(`${API_BASE}/AddBranchMaster`, branchData);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Failed to add branch: ${res.status} ${res.statusText}`, errorText);
      throw new Error("Failed to add branch");
    }
    
    const data = await HttpService.handleJsonResponse<Branch>(res);
    console.log("Branch added successfully:", data);
    return data;
  },

  async updateBranch(id: string | number, branchData: Partial<Branch>): Promise<Branch | null> {
    console.log("Updating branch ID:", id, "with data:", branchData);
    
    const payload = { ...branchData, BranchId: id };
    
    const res = await HttpService.post(`${API_BASE}/UpdateBranchMasterDetails`, payload);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Failed to update branch: ${res.status} ${res.statusText}`, errorText);
      throw new Error("Failed to update branch");
    }
    
    const data = await HttpService.handleJsonResponse<Branch>(res);
    console.log("Branch updated successfully:", data);
    return data;
  },

  async deleteBranch(id: string | number): Promise<boolean> {
    console.log("Deleting branch with ID:", id);

    if (!id) {
      throw new Error("Branch ID is required for deletion");
    }

    const res = await HttpService.post(`${API_BASE}/DeleteBranchMasterDetails/${id}`);

    console.log("Delete response status:", res.status);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Delete API error:", errorText);
      throw new Error(`Failed to delete branch: ${res.status} ${res.statusText}`);
    }

    const data = await HttpService.handleJsonResponse<any>(res);
    console.log("Delete response data:", data);

    return data.status === 200 || data.Status === 200 || res.status === 200;
  },

  // For LOV dropdown: get all companies (reuse companyService)
  async getCompanies(): Promise<Company[]> {
    try {
      const response = await companyService.getCompanies(1, 100, {} as any);
      console.log("Companies for dropdown fetched:", response.companies.length, "items");
      return response.companies;
    } catch (error) {
      console.error("Error fetching companies for dropdown:", error);
      return []; // Return empty array on error instead of breaking the UI
    }
  },
  
  // For company dropdown with search functionality
  async getCompanyDropdown(companyName?: string): Promise<CompanyDropdownItem[]> {
    const params: Record<string, any> = {};
    if (companyName) params.companyName = companyName;
    
    const queryString = buildQuery(params);
    const url = `http://localhost:5285/api/Help/CompanyDropDown${queryString ? `?${queryString}` : ''}`;
    
    console.log("Fetching company dropdown from URL:", url);
    const res = await HttpService.get(url);
    
    if (!res.ok) {
      console.error("Failed to fetch company dropdown with status:", res.status);
      throw new Error("Failed to fetch company dropdown data");
    }
    
    const data = await HttpService.handleJsonResponse<CompanyDropdownItem[]>(res);
    console.log("Company dropdown data received:", data.length, "items");
    return data;
  },
};
