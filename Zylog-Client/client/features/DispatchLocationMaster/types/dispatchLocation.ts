export interface DispatchLocationDto {
  dispatchLocationId: number;
  dispatchLoCationName: string;
  dispatchlocationType: string;
  isActive: boolean;
}

export interface DispatchLocationFormData {
  dispatchLoCationName: string;
  dispatchlocationType: string;
  isActive: boolean;
  dispatchLocationId?: number;
}

export interface DispatchLocationFilters {
  search?: string;
  dispatchlocationType?: string;
  isActive?: boolean;
}
