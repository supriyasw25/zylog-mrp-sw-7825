// Removed stray async method outside companyService object
import { Company } from "../types/company";
import HttpService from "../../../services/httpService";

export interface CompanyListResponse {
  companies: Company[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CompanyFilters {
  search?: string;
  industry?: string;
  status?: string;
}

const API_BASE = "/Company";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const companyService = {
  exportCompaniesToExcel: async function (search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowCompanyMasterList?${buildQuery(params)}`;
      
      console.log("Exporting companies to Excel from URL:", url);
      // Using fetch for blob response as HttpService might not support blob response type
      const res = await fetch(url, { 
        method: "GET",
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error("Failed to export companies");
      }
      
      // Explicitly set the response type to blob with proper Excel MIME type
      const contentType = res.headers.get('content-type') || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const blob = await res.blob();
      
      // Create a new blob with the correct MIME type to ensure proper Excel format
      return new Blob([blob], { 
        type: contentType.includes('excel') ? contentType : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
    } catch (error) {
      console.error("Error in exportCompaniesToExcel:", error);
      throw error;
    }
  },
  
  importCompaniesFromExcel: async function (file: File): Promise<{ success: boolean; message: string; data?: any }> {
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
      
      console.log("Importing companies from Excel file:", file.name);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const url = `${API_BASE}/ImportCompanyExcel`;
      console.log("Uploading Excel file to:", url);
      
      // Using fetch for FormData uploads as HttpService might not handle FormData properly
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
        message: "Companies imported successfully",
        data
      };
    } catch (error) {
      console.error("Error importing companies:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to import companies"
      };
    }
  },
  // Get companies with pagination and filtering
  async getCompanies(
    page: number = 1,
    limit: number = 10,
    filters: CompanyFilters = {},
    isExcelDownload: boolean = false
  ): Promise<CompanyListResponse> {
    const params: Record<string, any> = {
      PageNumber: page,
      PageSize: limit,
      Isexceldownload: isExcelDownload,
    };
    
    console.log("API Request params:", { page, limit, filters });
    
    if (filters.search) params.searchPagination = filters.search;
    if (filters.industry && filters.industry !== "all") params.Industry = filters.industry;
    if (filters.status && filters.status !== "all") params.Status = filters.status;
    
    const url = `${API_BASE}/ShowCompanyMasterList?${buildQuery(params)}`;
    console.log("Fetching companies from URL:", url);
    
    const res = await HttpService.get(url);
    if (!res.ok) throw new Error("Failed to fetch companies");
    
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

    const patchedCompanies = (data.items || data.companies || data || []).map((c: any) => ({
      ...c,
      // Ensure both id and companyId are available for different use cases
      id: c.id || c.companyId || c.Id || c.CompanyId,
      companyId: c.companyId || c.CompanyId || c.id || c.Id
    }));
    return {
      companies: patchedCompanies,
      total,
      page: pageNum,
      limit: pageSize,
      totalPages,
    };
  },

  async getCompanyById(id: string): Promise<Company | null> {
    const res = await HttpService.get(`${API_BASE}/ShowCompanyMasterDetails/${id}`);
    if (!res.ok) throw new Error("Failed to fetch company");
    return await HttpService.handleJsonResponse<Company>(res);
  },

  async addCompany(companyData: Omit<Company, "id" | "createdAt" | "updatedAt">): Promise<Company> {
    const res = await HttpService.post(`${API_BASE}/AddCompanyMaster`, companyData);
    if (!res.ok) throw new Error("Failed to add company");
    return await HttpService.handleJsonResponse<Company>(res);
  },

  async updateCompany(id: string, companyData: Partial<Company>): Promise<Company | null> {
    // The backend expects the full CompanyDto, so include id
    const res = await HttpService.post(`${API_BASE}/UpdateCompanyMasterDetails`, { ...companyData, CompanyId: id });
    if (!res.ok) throw new Error("Failed to update company");
    return await HttpService.handleJsonResponse<Company>(res);
  },

  async deleteCompany(companyId: string): Promise<boolean> {
    console.log("Deleting company with ID:", companyId);

    if (!companyId) {
      throw new Error("Company ID is required for deletion");
    }

    const res = await HttpService.post(`${API_BASE}/DeleteCompanyMasterDetails/${companyId}`, {});
    console.log("Delete response status:", res.status);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Delete API error:", errorText);
      throw new Error(`Failed to delete company: ${res.status} ${res.statusText}`);
    }

    const data = await HttpService.handleJsonResponse<any>(res);
    console.log("Delete response data:", data);

    return data.Status === 200 || data.status === 200 || res.status === 200;
  },

  async getIndustries(): Promise<string[]> {
    // Fetch all companies, extract unique industries
    const url = `${API_BASE}/ShowCompanyMasterList?PageNumber=1&PageSize=1000`;
    const res = await HttpService.get(url);
    if (!res.ok) throw new Error("Failed to fetch industries");
    const data = await HttpService.handleJsonResponse<any>(res);
    const companies = data.items || data || [];
    const industries = Array.from(new Set(companies.map((c: any) => c.industry || c.Industry).filter(Boolean))) as string[];
    return industries.sort();
  },
};
