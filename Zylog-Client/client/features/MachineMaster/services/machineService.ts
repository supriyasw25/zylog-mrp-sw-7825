import { MachineDto } from "../types/machine";
import HttpService from "../../../services/httpService";
import { AuthService } from "../../../services/authService";

export interface MachineListResponse {
  machines: MachineDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface MachineFilters {
  search?: string;
  machineName?: string;
  serialNumber?: string;
  machineModel?: string;
  isActive?: boolean;
}

const API_BASE = "/Machine";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const machineService = {
  async getMachines(
    page: number = 1,
    limit: number = 10,
    filters: MachineFilters = {}
  ): Promise<MachineListResponse> {
    try {
      console.log("Fetching machines with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.machineName) params.MachineName = filters.machineName;
      if (filters.serialNumber) params.SerialNumber = filters.serialNumber;
      if (filters.machineModel) params.MachineModel = filters.machineModel;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowMachineMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      const res = await HttpService.get(url);
      
      if (!res.ok) {
        console.error(`Failed to fetch machines: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch machines: ${res.status} ${res.statusText}`);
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
        machines: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getMachines:", error);
      throw error;
    }
  },

  async getMachineById(id: number): Promise<MachineDto | null> {
    try {
      console.log("Fetching machine details for ID:", id);
      const res = await HttpService.get(`${API_BASE}/GetMachineByDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to fetch machine details: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to fetch machine details: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MachineDto>(res);
      console.log("Machine details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getMachineById:", error);
      throw error;
    }
  },

  async addMachine(machineData: Omit<MachineDto, "machineId">): Promise<MachineDto> {
    try {
      console.log("Adding new machine:", machineData);
      const res = await HttpService.post(`${API_BASE}/AddMachineMaster`, machineData);
      
      if (!res.ok) {
        console.error(`Failed to add machine: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to add machine: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MachineDto>(res);
      console.log("Machine added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addMachine:", error);
      throw error;
    }
  },

  async updateMachine(id: number, machineData: Partial<MachineDto>): Promise<MachineDto | null> {
    try {
      console.log("Updating machine with ID:", id, "Data:", machineData);
      const payload = { ...machineData, MachineId: id };
      const res = await HttpService.post(`${API_BASE}/UpdateMachineMasterDetails`, payload);
      
      if (!res.ok) {
        console.error(`Failed to update machine: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to update machine: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<MachineDto>(res);
      console.log("Machine updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateMachine:", error);
      throw error;
    }
  },

  async deleteMachine(id: number): Promise<boolean> {
    try {
      console.log("Deleting machine with ID:", id);
      const res = await HttpService.post(`${API_BASE}/DeleteMachineMasterDetails/${id}`);
      
      if (!res.ok) {
        console.error(`Failed to delete machine: ${res.status} ${res.statusText}`);
        throw new Error(`Failed to delete machine: ${res.status} ${res.statusText}`);
      }
      
      const data = await HttpService.handleJsonResponse<any>(res);
      console.log("Delete operation response:", data);
      return data.Status === 200;
    } catch (error) {
      console.error("Error in deleteMachine:", error);
      throw error;
    }
  },
};
