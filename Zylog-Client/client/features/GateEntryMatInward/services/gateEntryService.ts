import { GateEntry, GateEntryFormData, GateEntryWithItems } from "../types/gateEntry";

export interface GateEntryListResponse {
  gateEntries: GateEntry[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GateEntryFilters {
  search?: string;
  document?: string;
  supplierName?: string;
  vehicleNo?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
}

const API_BASE = "http://localhost:5285/api/GateEntryMatInward";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  return Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(params[k]))
    .join("&");
}

export const gateEntryService = {
  // Export to Excel
  exportGateEntriesToExcel: async function (search?: string): Promise<Blob> {
    const params: Record<string, any> = { Isexceldownload: true };
    if (search) params.searchPagination = search;
    const url = `${API_BASE}/ShowGateEntryMatInwardList?${buildQuery(params)}`;
    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error("Failed to export gate entries");
    return await res.blob();
  },

  // Get gate entries with pagination and filtering
  async getGateEntries(
    page: number = 1,
    limit: number = 10,
    filters: GateEntryFilters = {},
    isExcelDownload: boolean = false
  ): Promise<GateEntryListResponse> {
    const params: Record<string, any> = {
      PageNumber: page,
      PageSize: limit,
      Isexceldownload: isExcelDownload,
    };
    
    if (filters.search) params.searchPagination = filters.search;
    if (filters.document && filters.document !== "all") params.Document = filters.document;
    if (filters.supplierName) params.SupplierName = filters.supplierName;
    if (filters.vehicleNo) params.VehicleNo = filters.vehicleNo;
    if (filters.status && filters.status !== "all") params.Status = filters.status;
    if (filters.fromDate) params.FromDate = filters.fromDate;
    if (filters.toDate) params.ToDate = filters.toDate;
    
    const url = `${API_BASE}/ShowGateEntryMatInwardList?${buildQuery(params)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch gate entries");
    
    const data = await res.json();
    
    // Pagination info from headers
    const pagination = res.headers.get("Pagination");
    let total = 0, pageNum = page, pageSize = limit, totalPages = 1;
    if (pagination) {
      try {
        const p = JSON.parse(pagination);
        total = p.totalItems;
        pageNum = p.currentPage;
        pageSize = p.itemsPerPage;
        totalPages = p.totalPages;
      } catch {}
    }
    
    return {
      gateEntries: data.items || data || [],
      total,
      page: pageNum,
      limit: pageSize,
      totalPages,
    };
  },

  // Get single gate entry by ID
  async getGateEntryById(id: string): Promise<GateEntryWithItems | null> {
    const res = await fetch(`${API_BASE}/ShowGateEntryMatInwardDetails/${id}`);
    if (!res.ok) throw new Error("Failed to fetch gate entry");
    return await res.json();
  },

  // Add new gate entry
  async addGateEntry(gateEntryData: GateEntryFormData): Promise<GateEntry> {
    const res = await fetch(`${API_BASE}/AddGateEntryMatInward`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gateEntryData),
    });
    if (!res.ok) throw new Error("Failed to add gate entry");
    return await res.json();
  },

  // Update gate entry
  async updateGateEntry(id: string, gateEntryData: Partial<GateEntryFormData>): Promise<GateEntry | null> {
    const res = await fetch(`${API_BASE}/UpdateGateEntryMatInwardDetails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...gateEntryData, GateEntryId: id }),
    });
    if (!res.ok) throw new Error("Failed to update gate entry");
    return await res.json();
  },

  // Delete gate entry
  async deleteGateEntry(id: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/DeleteGateEntryMatInwardDetails/${id}`, {
      method: "POST"
    });
    if (!res.ok) throw new Error("Failed to delete gate entry");
    const data = await res.json();
    return data.Status === 200;
  },

  // Get document types
  async getDocumentTypes(): Promise<string[]> {
    const url = `${API_BASE}/ShowGateEntryMatInwardList?PageNumber=1&PageSize=1000`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch document types");
    const data = await res.json();
    const gateEntries = data.items || data || [];
    const documentTypes = Array.from(new Set(gateEntries.map((g: any) => g.document || g.Document).filter(Boolean))) as string[];
    return documentTypes.sort();
  },

  // Get suppliers
  async getSuppliers(): Promise<{ code: string; name: string }[]> {
    const url = `${API_BASE}/ShowGateEntryMatInwardList?PageNumber=1&PageSize=1000`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch suppliers");
    const data = await res.json();
    const gateEntries = data.items || data || [];
    const suppliers = Array.from(new Set(gateEntries.map((g: any) => ({
      code: g.supplierCode || g.SupplierCode,
      name: g.supplierName || g.SupplierName
    })).filter((s: any) => s.code && s.name)));
    return suppliers as { code: string; name: string }[];
  },

  // Get transporters
  async getTransporters(): Promise<string[]> {
    const url = `${API_BASE}/ShowGateEntryMatInwardList?PageNumber=1&PageSize=1000`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch transporters");
    const data = await res.json();
    const gateEntries = data.items || data || [];
    const transporters = Array.from(new Set(gateEntries.map((g: any) => g.transporterName || g.TransporterName).filter(Boolean))) as string[];
    return transporters.sort();
  },

  // Get branches
  async getBranches(): Promise<string[]> {
    const url = `${API_BASE}/ShowGateEntryMatInwardList?PageNumber=1&PageSize=1000`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch branches");
    const data = await res.json();
    const gateEntries = data.items || data || [];
    const branches = Array.from(new Set(gateEntries.map((g: any) => g.branch || g.Branch).filter(Boolean))) as string[];
    return branches.sort();
  },

  // Get departments
  async getDepartments(): Promise<string[]> {
    const url = `${API_BASE}/ShowGateEntryMatInwardList?PageNumber=1&PageSize=1000`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch departments");
    const data = await res.json();
    const gateEntries = data.items || data || [];
    const departments = Array.from(new Set(gateEntries.map((g: any) => g.departmentName || g.DepartmentName).filter(Boolean))) as string[];
    return departments.sort();
  },
};
