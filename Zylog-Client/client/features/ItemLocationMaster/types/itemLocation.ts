export interface ItemLocationDto {
  itemLocationID: number;
  branchId: number;
  companyId: number;
  itemId: number;
  locationName?: string;
  itemName?: string;
  branchName?: string;
  companyName?: string;
  description?: string;
  locationType?: string;
  length?: string;
  breadth?: string;
  height?: string;
  maxWeightCapacity: number;
  maxWeightNumber: number;
  enabledFlag: boolean;
  isActive: boolean;
}

export interface ItemLocationFormData {
  branchId: number;
  companyId: number;
  itemId: number;
  itemName: string;
  itemCode: string;
  locationName: string;
  description: string;
  locationType: string;
  length: string;
  breadth: string;
  height: string;
  maxWeightCapacity: number;
  maxWeightNumber: number;
  enabledFlag: boolean;
  isActive: boolean;
  itemLocationID?: number;
}

export interface ItemLocationFilters {
  search?: string;
  locationName?: string;
  itemName?: string;
  companyName?: string;
  branchName?: string;
  locationType?: string;
  isActive?: boolean;
}

export interface ItemLocationListResponse {
  itemLocations: ItemLocationDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
