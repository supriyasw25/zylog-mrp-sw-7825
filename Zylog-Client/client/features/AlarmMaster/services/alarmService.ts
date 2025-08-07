import { AlarmDto } from "../types/alarm";
import HttpService from "../../../services/httpService";

export interface MachineDropdownItem {
  id: number;
  text: string;
}

export interface AlarmListResponse {
  alarms: AlarmDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AlarmFilters {
  search?: string;
  machineName?: string;
  isActive?: boolean;
}

const API_BASE = "/Alarm";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const alarmService = {
  exportAlarmsToExcel: async function (search?: string): Promise<Blob> {
    try {
      console.log("Exporting alarms to Excel with search:", search);
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      const url = `${API_BASE}/ShowAlarmMasterList?${buildQuery(params)}`;
      
      console.log("Exporting alarms to Excel from URL:", url);
      
      // Using fetch directly for blob response since HttpService might not support it
      const res = await fetch(url, { method: "GET" });
      
      if (!res.ok) {
        console.error("Export failed with status:", res.status);
        throw new Error(`Failed to export alarms: ${res.status} ${res.statusText}`);
      }
      
      return await res.blob();
    } catch (error) {
      console.error("Error in exportAlarmsToExcel:", error);
      throw error;
    }
  },

  async getAlarms(
    page: number = 1,
    limit: number = 10,
    filters: AlarmFilters = {},
    isExcelDownload: boolean = false
  ): Promise<AlarmListResponse> {
    try {
      console.log("Fetching alarms with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
        Isexceldownload: isExcelDownload,
      };
      if (filters.search) params.searchPagination = filters.search;
      if (filters.machineName && filters.machineName !== "all") params.MachineName = filters.machineName;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      
      const url = `${API_BASE}/ShowAlarmMasterList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      
      const response = await HttpService.get(url);
      
      if (!response.ok) throw new Error(`Failed to fetch alarms: ${response.status} ${response.statusText}`);
      
      // Check for pagination info in headers
      let headerPagination = null;
      const paginationHeader = response.headers.get('X-Pagination') || 
                              response.headers.get('Pagination') || 
                              response.headers.get('x-pagination') ||
                              response.headers.get('pagination');
      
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
          [...new Set(response.headers.entries())].reduce((obj, [key, val]) => {
            obj[key] = val;
            return obj;
          }, {} as Record<string, string>)
        );
      }
      
      const data = await response.json();
      console.log("API response data:", data);

      // Extract pagination info from response headers if available, otherwise fall back to body
      const total = headerPagination?.totalItems || data.totalItems || data.total || 0;
      const pageNum = headerPagination?.currentPage || data.currentPage || data.page || page;
      const pageSize = headerPagination?.itemsPerPage || data.itemsPerPage || data.pageSize || limit;
      const totalPages = headerPagination?.totalPages || data.totalPages || Math.ceil(total / pageSize);

      console.log("Pagination info:", { total, pageNum, pageSize, totalPages });
      
      return {
        alarms: data.items || data || [],
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getAlarms:", error);
      throw error;
    }
  },

  async getAlarmById(id: number): Promise<AlarmDto | null> {
    console.log(`Fetching alarm with ID ${id} from ${API_BASE}/ShowAlarmMasterDetails/${id}`);
    try {
      // Using the exact endpoint format from the controller
      const response = await HttpService.get(`${API_BASE}/ShowAlarmMasterDetails/${id}`);
      console.log("API response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error response:", errorText);
        throw new Error(`Failed to fetch alarm: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("API response data:", data);
      return data;
    } catch (error) {
      console.error("Error in getAlarmById:", error);
      throw error;
    }
  },

  async addAlarm(alarmData: Omit<AlarmDto, "alarmId">): Promise<AlarmDto> {
    try {
      console.log("Adding new alarm:", alarmData);
      const response = await HttpService.post(`${API_BASE}/AddAlarmMaster`, alarmData);
      
      if (!response.ok) {
        console.error(`Failed to add alarm: ${response.status} ${response.statusText}`);
        throw new Error(`Failed to add alarm: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Alarm added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addAlarm:", error);
      throw error;
    }
  },

  async updateAlarm(id: number, alarmData: Partial<AlarmDto>): Promise<AlarmDto | null> {
    try {
      console.log("Updating alarm with ID:", id, "Data:", alarmData);
      const response = await HttpService.post(`${API_BASE}/UpdateAlarmMasterDetails`, 
        { ...alarmData, AlarmId: id }
      );
      
      if (!response.ok) {
        console.error(`Failed to update alarm: ${response.status} ${response.statusText}`);
        throw new Error(`Failed to update alarm: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Alarm updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateAlarm:", error);
      throw error;
    }
  },

  async deleteAlarm(id: number): Promise<boolean> {
    try {
      console.log("Deleting alarm with ID:", id);
      const response = await HttpService.post(`${API_BASE}/DeleteAlarmById/${id}`);
      
      if (!response.ok) {
        console.error(`Failed to delete alarm: ${response.status} ${response.statusText}`);
        throw new Error(`Failed to delete alarm: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Delete alarm response:", data);
      return data.status === 200;
    } catch (error) {
      console.error("Error in deleteAlarm:", error);
      throw error;
    }
  },

  async getMachines(): Promise<string[]> {
    try {
      console.log("Fetching all machines");
      const url = `${API_BASE}/ShowAlarmMasterList?PageNumber=1&PageSize=1000`;
      const response = await HttpService.get(url);
      
      if (!response.ok) {
        console.error(`Failed to fetch machines: ${response.status} ${response.statusText}`);
        throw new Error(`Failed to fetch machines: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      const alarms = data.items || data || [];
      const machines = Array.from(new Set(alarms.map((a: any) => a.machineName || a.MachineName).filter(Boolean))) as string[];
      
      console.log(`Retrieved ${machines.length} unique machines`);
      return machines.sort();
    } catch (error) {
      console.error("Error in getMachines:", error);
      throw error;
    }
  },
  
  async getMachineDropdown(): Promise<MachineDropdownItem[]> {
    try {
      console.log("Fetching machine dropdown data");
      const response = await HttpService.get("/Help/MachineDropDown");
      
      if (!response.ok) {
        throw new Error(`Failed to fetch machine dropdown: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Machine dropdown data:", data);
      
      return Array.isArray(data) 
        ? data.map(item => ({
            id: item.id || item.Id || item.machineId || item.MachineId,
            text: item.text || item.Text || item.machineName || item.MachineName
          }))
        : [];
    } catch (error) {
      console.error("Error in getMachineDropdown:", error);
      throw error;
    }
  }
};
