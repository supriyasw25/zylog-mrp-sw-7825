export interface UserDto {
  id?: number;
  userId: number;
  userName: string;
  fullName: string;
    firstName: string;
    middelName: string;
    lastName: string;
    usertype?: string;
  email: string;
  phoneNumber?: string;
  companyId: number;
  companyName?: string;
  roleId: number;
  roleName?: string;
  isActive: boolean;
  createdDate: string;
  lastLoginDate?: string;
  department?: string;
  designation?: string;
  employeeCode?: string;
  joiningDate?: string;
  reportingManagerId?: number;
  reportingManagerName?: string;
  roleIds?: [number];
  branchIds?: [number];
  warehouseIds?: [number]; 
  warehouseNames?: [string];
  branchNames?: [string];
}

export interface AddUserDto {
  id?: number;
  userName: string;
  email: string;
  companyId: number;
  usertypeId: number;
  password: string;
  firstName: string;
  middelName?: string; // Note: API has typo, keeping it consistent
  lastName: string;
  phonenumber?: string;
  location?: string;
  profilePicture?: string;
  gender?: string;
  designation?: string;
  department?: string;
  branchIds: number[];
  warehouseIds: number[];
  branchNames: string[];
  warehouseNames: string[];
  roleIds: number[];
}

export interface UserFormData {
  id?: number;
  userName: string;
  email: string;
  password?: string;
  confirmPassword?: string;
  firstName: string;
  middelName?: string;
  lastName: string;
  phonenumber?: string;
  location?: string;
  profilePicture?: string;
  gender?: string;
  companyId: number;
  usertypeId: number;
  roleIds: number[];
  department?: string;
  designation?: string;
  branchIds: number[];
  warehouseIds: number[];
  branchNames: string[];
  warehouseNames: string[];
  // userId removed, use id for update logic
}

export interface UserFilters {
  // id property only once
  id?: number;
  search?: string;
  companyId?: number;
  roleId?: number;
  isActive?: boolean;
  department?: string;
}

export interface UserListResponse {
  users: UserDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
