export interface MoldDto {
  moldId: number;
  moldNumber?: string;
  moldName?: string;
  description?: string;
  isActive: boolean;
}

export interface MoldFormData {
  moldNumber: string;
  moldName: string;
  description: string;
  isActive: boolean;
  moldId?: number;
}

export interface MoldFilters {
  search?: string;
  moldNumber?: string;
  moldName?: string;
  isActive?: boolean;
}

export interface MoldListResponse {
  molds: MoldDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
