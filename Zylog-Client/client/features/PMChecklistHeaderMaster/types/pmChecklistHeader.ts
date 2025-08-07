export interface PMChecklistHeaderDto {
  pmChecklistId: number;
  checklistNumber?: string;
  isActive: boolean;
  pmChecklistLines?: PMChecklistLineDto[];
}

export interface PMChecklistLineDto {
  pmChecklistlineId: number;
  pmChecklistId: number;
  section: number;
  header?: string;
  specifications?: string;
  description?: string;
  revisionNo?: string;
  isActive: boolean;
  wrf?: string; // date-time
}

export interface PMChecklistHeaderFormData {
  checklistNumber: string;
  isActive: boolean;
  pmChecklistId?: number;
  pmChecklistLines?: PMChecklistLineFormData[];
}

export interface PMChecklistLineFormData {
  pmChecklistlineId?: number;
  pmChecklistId?: number;
  section: number;
  header: string;
  specifications: string;
  description: string;
  revisionNo: string;
  isActive: boolean;
  wrf: string; // date-time string
}

export interface PMChecklistHeaderFilters {
  search?: string;
  checklistNumber?: string;
  isActive?: boolean;
}

export interface PMChecklistHeaderListResponse {
  pmChecklistHeaders: PMChecklistHeaderDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
