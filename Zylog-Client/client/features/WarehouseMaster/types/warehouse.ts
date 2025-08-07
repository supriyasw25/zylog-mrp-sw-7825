export interface WarehouseDto {
  warehouseId: number;
  warehouseCode?: string;
  warehouseName?: string;
  street?: string;
  block?: string;
  zipCode?: string;
  city?: string;
  county?: string;
  country_Region?: string;
  branchName?: string;
  locationName?: string;
  state?: string;
  location?: number;
  businessPlaceID?: number;
  whsMapping?: string;
  isActive: boolean;
}

export interface WarehouseFormData {
  warehouseCode: string;
  warehouseName: string;
  street: string;
  block: string;
  zipCode: string;
  city: string;
  county: string;
  country_Region: string;
  branchName: string;
  state: string;
  location: number;
  businessPlaceID: number;
  whsMapping: string;
  isActive: boolean;
  warehouseId?: number;
}

export interface WarehouseFilters {
  search?: string;
  warehouseCode?: string;
  warehouseName?: string;

  city?: string;
  country_Region?: string;
  isActive?: boolean;
}
