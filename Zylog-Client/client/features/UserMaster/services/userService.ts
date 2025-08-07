import { UserDto, AddUserDto, UserFilters, UserListResponse } from "../types/user";
import HttpService from "../../../services/httpService";

function buildQuery(params: Record<string, any>) {
  const esc = encodeURIComponent;
  const query = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => esc(k) + "=" + esc(String(params[k])))
    .join("&");
  
  console.log("Built query string:", query);
  return query;
}

export const userService = {
  // Get user type dropdown
  async getUserTypeDropdown(): Promise<any[]> {
    try {
      const response = await fetch(`${HttpService.baseURL}/Help/UserTypeDropDown`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching user type dropdown:", error);
      return [];
    }
  },
  // Get role dropdown
  async getRoleDropdown(): Promise<any[]> {
    try {
      const response = await fetch(`${HttpService.baseURL}/Help/RoleDropdown`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching role dropdown:", error);
      return [];
    }
  },
  // Get warehouse dropdown
  async getWarehouseDropdown(): Promise<any[]> {
    try {
      const response = await fetch(`${HttpService.baseURL}/Help/WarehouseDropDown`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching warehouse dropdown:", error);
      return [];
    }
  },
  // Get branch dropdown by company
  async getBranchDropdown(companyId: number): Promise<any[]> {
    try {
      const response = await fetch(`${HttpService.baseURL}/Help/BranchDropDown?companyId=${companyId}`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching branch dropdown:", error);
      return [];
    }
  },
  // Get users list with pagination and filters
  async getUsers(
    page: number = 1,
    limit: number = 10,
    filters: UserFilters = {}
  ): Promise<UserListResponse> {
    try {
      console.log("Fetching users with page:", page, "limit:", limit, "filters:", filters);
      const params: Record<string, any> = {
        PageNumber: page,
        PageSize: limit,
      };
      
      if (filters.search) params.searchPagination = filters.search;
      if (filters.companyId) params.CompanyId = filters.companyId;
      if (filters.roleId) params.RoleId = filters.roleId;
      if (filters.isActive !== undefined) params.IsActive = filters.isActive;
      if (filters.department) params.Department = filters.department;
      
      const url = `User/ShowUserList?${buildQuery(params)}`;
      console.log("Requesting URL:", url);
      
      const response = await HttpService.get1(url);
      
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
      }
      
      const data = await HttpService.handleJsonResponse<any>(response);
      console.log("API response data:", data);

      // Extract pagination info from response headers if available, otherwise fall back to body
      const total = headerPagination?.totalItems || data.totalItems || data.total || (Array.isArray(data) ? data.length : 0);
      const pageNum = headerPagination?.currentPage || data.currentPage || data.page || page;
      const pageSize = headerPagination?.itemsPerPage || data.itemsPerPage || data.pageSize || limit;
      const totalPages = headerPagination?.totalPages || data.totalPages || Math.ceil(total / pageSize);

      console.log("Pagination info:", { total, pageNum, pageSize, totalPages });
      
      return {
        users: Array.isArray(data) ? data : (data.users || data.items || []),
        total,
        page: pageNum,
        limit: pageSize,
        totalPages,
      };
    } catch (error) {
      console.error("Error in getUsers:", error);
      throw error;
    }
  },

  // Get user by ID
  async getUserById(userId: number): Promise<UserDto | null> {
    try {
      console.log("Fetching user details for ID:", userId);
      const response = await HttpService.get1(`User/GetUserDetails?UserId=${userId}`);
      
      const data = await HttpService.handleJsonResponse<UserDto>(response);
      console.log("User details retrieved:", data);
      return data;
    } catch (error) {
      console.error("Error in getUserById:", error);
      throw error;
    }
  },

  // Add new user
  async addUser(userData: AddUserDto): Promise<UserDto> {
    try {
      console.log("Adding new user:", userData);
      const response = await HttpService.post1("User/AddUser", userData);
      
      const data = await HttpService.handleJsonResponse<UserDto>(response);
      console.log("User added successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in addUser:", error);
      throw error;
    }
  },

  // Update user
  async updateUser(userData: AddUserDto): Promise<UserDto | null> {
    try {
       const payload = userData;
      console.log("Updating user:", payload);
      const response = await HttpService.post1("User/UpdateUser", payload);
      
      const data = await HttpService.handleJsonResponse<UserDto>(response);
      console.log("User updated successfully:", data);
      return data;
    } catch (error) {
      console.error("Error in updateUser:", error);
      throw error;
    }
  },

  // Export users to Excel
  async exportUsersToExcel(search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      
      const url = `User/ShowUserList?${buildQuery(params)}`;
      console.log("Exporting users to Excel from URL:", url);
      
      const response = await HttpService.get1(url, {
        headers: {
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
        }
      });
      
      return await HttpService.handleBlobResponse(response);
    } catch (error) {
      console.error("Error in exportUsersToExcel:", error);
      throw error;
    }
  },

  // Delete user (if API supports it)
  async deleteUser(userId: number): Promise<boolean> {
    try {
      console.log("Deleting user with ID:", userId);
      // Note: This endpoint might not exist in the API spec, but following the pattern
      const response = await HttpService.post1(`User/DeleteUser?Id=${userId}`);
      
      const data = await HttpService.handleJsonResponse<any>(response);
      console.log("Delete operation response:", data);
      return data.Status === 200 || data.success === true;
    } catch (error) {
      console.error("Error in deleteUser:", error);
      // For now, return false if delete API doesn't exist
      return false;
    }
  },
};
