export interface ReasonDto {
  reasonId: number;
  reasonName?: string;
  reasonDescription?: string;
  isActive: boolean;
}

export interface ReasonFormData {
  reasonName: string;
  reasonDescription: string;
  isActive: boolean;
  reasonId?: number;
}

export interface ReasonFilters {
  search?: string;
  isActive?: boolean;
}
