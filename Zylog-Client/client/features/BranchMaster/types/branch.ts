export interface Branch {
  id?: string;  // Keep for backward compatibility if needed
  brId: number;
  branchId: number;
  companyId: string; // Reference to Company (LOV)
  branchName: string;
  companyName?: string;
  branchNameForeign?: string;
  address?: string;
  street?: string;
  streetNo?: string;
  buildingFloorRoom?: string;
  zipCode?: string;
  block?: string;
  city?: string;
  state?: string;
  countryRegion?: string;
  isActive?: boolean;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface BranchFormData {
  brId?: number;
  branchId?: number;
  companyId: string;
  branchName: string;
  branchNameForeign?: string;
  address?: string;
  street?: string;
  streetNo?: string;
  buildingFloorRoom?: string;
  zipCode?: string;
  block?: string;
  city?: string;
  state?: string;
  countryRegion?: string;
  isActive?: boolean;
  status?: "active" | "inactive";
  id?: string; // Internal, optional for form (backward compatibility)
} 