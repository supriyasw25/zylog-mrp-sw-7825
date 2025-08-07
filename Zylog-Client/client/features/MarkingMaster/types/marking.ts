export interface MarkingDto {
  markingId: number;
  markingName?: string;
  markingType?: string;
  markingDescription?: string;
  fileName?: string;
  filePath?: string;
  filetype?: string;
  isActive: boolean;
  createdBy: number;
  createdDate: string;
  updatedBy: number;
  updateDate: string;
}

export interface MarkingFormData {
  markingName: string;
  markingType: string;
  markingDescription: string;
  fileName: string;
  filePath: string;
  filetype: string;
  pathSrc?: string;
  isActive: boolean;
  markingId?: number;
}

export interface MarkingFilters {
  search?: string;
  markingName?: string;
  markingType?: string;
  isActive?: boolean;
}
