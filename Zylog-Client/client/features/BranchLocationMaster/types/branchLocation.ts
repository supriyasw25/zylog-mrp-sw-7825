export interface BranchLocationDto {
  branchLocationId: number;
  companyId: number;
  brId: number;
  companyName: string;
  branchName: string;
  branchLocationName: string;
  locationDescription: string;
  isActive: boolean;
}

export interface BranchLocationFormData {
  companyId: number;
  brId: number;
  branchLocationName: string;
  locationDescription: string;
  isActive: boolean;
  branchLocationId?: number;
}

export interface BranchLocationFilters {
  search?: string;
  companyName?: string;
  branchName?: string;
  isActive?: boolean;
}

export interface BranchLocationListResponse {
  branchLocations: BranchLocationDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
