export interface PackingConsumableDto {
  consumbleId: number;
  consumableNumber?: string;
  consumableName?: string;
  unitofMeasure?: string;
  perUnitPrice?: string;
  isActive: boolean;
}

export interface PackingConsumableFormData {
  consumableNumber: string;
  consumableName: string;
  unitofMeasure: string;
  perUnitPrice: string;
  isActive: boolean;
  consumbleId?: number;
}

export interface PackingConsumableFilters {
  search?: string;
  consumableNumber?: string;
  consumableName?: string;
  isActive?: boolean;
}

export interface PackingConsumableListResponse {
  packingConsumables: PackingConsumableDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
