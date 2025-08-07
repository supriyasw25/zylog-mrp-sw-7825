import { LocationDto } from "../../LocationMaster/types/location";
import HttpService from "../../../services/httpService";

export interface CompanyDropdownDto {
  id: number;
  companyId: number;
  name: string;
  companyName: string;
}

export interface BranchDropdownDto {
  id: number;
  name: string;
  companyId: number;
}

export interface ItemDropdownDto {
  id: number;
  itemId: number;
  itemNo: string;
  itemDescription?: string;
}

export interface WarehouseDropdownDto {
  warehouseId: number;
  warehouseName: string;
}

export const helpService = {
  async getItemDropdown(search?: string): Promise<ItemDropdownDto[]> {
    try {
      console.log("Fetching item dropdown with search:", search);
      let url = `/Help/ItemDropDown`;

      if (search) {
        url += `?Search=${encodeURIComponent(search)}`;
      }

      const response = await HttpService.get(url);
      const data = await HttpService.handleJsonResponse<ItemDropdownDto[]>(response);
      console.log("Item dropdown data retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getItemDropdown:", error);
      throw error;
    }
  },

  async getLocationDropdown(search?: string): Promise<LocationDto[]> {
    try {
      console.log("Fetching location dropdown with search:", search);
      let url = `/Help/LocationDropdown`;

      if (search) {
        url += `?Search=${encodeURIComponent(search)}`;
      }

      const response = await HttpService.get(url);
      const data = await HttpService.handleJsonResponse<LocationDto[]>(response);
      console.log("Location dropdown data retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getLocationDropdown:", error);
      throw error;
    }
  },

  async getCompanyDropdown(): Promise<CompanyDropdownDto[]> {
    try {
      console.log("Fetching company dropdown");
      const response = await HttpService.get("/Company/ShowCompanyMasterList");
      if (!response.ok) {
        throw new Error(`Failed to fetch company dropdown: ${response.status}`);
      }
      const data = await response.json();
      console.log("Company dropdown data retrieved:", data);
      return data.map((company: any) => ({
        companyId: company.companyId,
        companyName: company.companyName
      }));
    } catch (error) {
      console.error("Error in getCompanyDropdown:", error);
      throw error;
    }
  },

  async getBranchDropdown(companyId?: number): Promise<BranchDropdownDto[]> {
    try {
      console.log("Fetching branch dropdown for company:", companyId);
      let url = "/Branch/ShowBranchMasterList";

      if (companyId) {
        url += `?companyId=${companyId}`;
      }

      const response = await HttpService.get(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch branch dropdown: ${response.status}`);
      }
      const data = await response.json();
      console.log("Branch dropdown data retrieved:", data);
      return data.map((branch: any) => ({
        id: branch.branchId,
        name: branch.branchName,
        companyId: branch.companyId
      }));
    } catch (error) {
      console.error("Error in getBranchDropdown:", error);
      throw error;
    }
  },

  async getWarehouseDropdown(search?: string): Promise<WarehouseDropdownDto[]> {
    try {
      console.log("Fetching warehouse dropdown with search:", search);
      let url = `/Help/WarehouseDropDown`;

      if (search) {
        url += `?warehouseName=${encodeURIComponent(search)}`;
      }

      const response = await HttpService.get(url);
      const data = await HttpService.handleJsonResponse<WarehouseDropdownDto[]>(response);
      console.log("Warehouse dropdown data retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getWarehouseDropdown:", error);
      throw error;
    }
  }
};
