export interface QualityChecklistHeaderDto {
  checklistHeaderId: number;
  checklistNumber: string;
  numberOfPoints: number;
  isActive: boolean;
  qualityChecklistLines?: QualityChecklistLineDto[];
}

export interface QualityChecklistLineDto {
  checklistLineId: number;
  checklistHeaderId: number;
  section: string;
  specifications: string;
  description: string;
  isActive: boolean;
}

export interface ChecklistHeaderFormData {
  checklistNumber: string;
  numberOfPoints: number;
  isActive: boolean;
  checklistHeaderId?: number;
  qualityChecklistLines?: QualityChecklistLineDto[];
}

export interface ChecklistHeaderFilters {
  search?: string;
  isActive?: boolean;
}

export interface ChecklistHeaderListResponse {
  checklistHeaders: QualityChecklistHeaderDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QualityChecklistLineFormData {
  section: string;
  specifications: string;
  description: string;
  isActive: boolean;
  checklistLineId?: number;
  checklistHeaderId?: number;
}
