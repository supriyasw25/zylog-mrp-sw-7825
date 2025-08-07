import { GateEntryEmptyVehiclePickup, GateEntryEmptyVehiclePickupFormData } from "../types/gateEntryEmptyVehicle";

export interface GateEntryEmptyVehiclePickupListResponse {
  gateEntries: GateEntryEmptyVehiclePickup[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GateEntryEmptyVehiclePickupFilters {
  search?: string;
  vehicleNo?: string;
  transporterName?: string;
  branch?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
}

const API_BASE = "http://localhost:5285/api/GateEntryEmptyVehiclePickup";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  return Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(params[k]))
    .join("&");
}

export const gateEntryEmptyVehicleService = {
  // Export to Excel
  exportGateEntriesToExcel: async function (search?: string): Promise<Blob> {
    const params: Record<string, any> = { Isexceldownload: true };
    if (search) params.searchPagination = search;
    const url = `${API_BASE}/ShowGateEntryEmptyVehiclePickupList?${buildQuery(params)}`;
    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error("Failed to export gate entries");
    return await res.blob();
  },

  // Get gate entries with pagination and filtering
  async getGateEntries(
    page: number = 1,
    limit: number = 10,
    filters: GateEntryEmptyVehiclePickupFilters = {},
    isExcelDownload: boolean = false
  ): Promise<GateEntryEmptyVehiclePickupListResponse> {
    const params: Record<string, any> = {
      PageNumber: page,
      PageSize: limit,
      Isexceldownload: isExcelDownload,
    };
    
    if (filters.search) params.searchPagination = filters.search;
    if (filters.vehicleNo) params.VehicleNo = filters.vehicleNo;
    if (filters.transporterName) params.TransporterName = filters.transporterName;
    if (filters.branch) params.Branch = filters.branch;
    if (filters.status && filters.status !== "all") params.Status = filters.status;
    if (filters.fromDate) params.FromDate = filters.fromDate;
    if (filters.toDate) params.ToDate = filters.toDate;
    
    const url = `${API_BASE}/ShowGateEntryEmptyVehiclePickupList?${buildQuery(params)}`;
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
  async getGateEntryById(id: string): Promise<GateEntryEmptyVehiclePickup | null> {
    const res = await fetch(`${API_BASE}/ShowGateEntryEmptyVehiclePickupDetails/${id}`);
    if (!res.ok) throw new Error("Failed to fetch gate entry");
    return await res.json();
  },

  // Add new gate entry
  async addGateEntry(gateEntryData: GateEntryEmptyVehiclePickupFormData): Promise<GateEntryEmptyVehiclePickup> {
    const res = await fetch(`${API_BASE}/AddGateEntryEmptyVehiclePickup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gateEntryData),
    });
    if (!res.ok) throw new Error("Failed to add gate entry");
    return await res.json();
  },

  // Update gate entry
  async updateGateEntry(id: string, gateEntryData: Partial<GateEntryEmptyVehiclePickupFormData>): Promise<GateEntryEmptyVehiclePickup | null> {
    const res = await fetch(`${API_BASE}/UpdateGateEntryEmptyVehiclePickupDetails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...gateEntryData, GateEntryId: id }),
    });
    if (!res.ok) throw new Error("Failed to update gate entry");
    return await res.json();
  },

  // Delete gate entry
  async deleteGateEntry(id: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/DeleteGateEntryEmptyVehiclePickupDetails/${id}`, {
      method: "POST"
    });
    if (!res.ok) throw new Error("Failed to delete gate entry");
    const data = await res.json();
    return data.Status === 200;
  },
};
