export interface StandardNestingDto {
  nestingId: number;
  itemId?: number;
  mainPartId?: number;
  childPartId?: number;
  pattenName?: string;
  pattenType?: string;
  itemName?: string;
  flag?: string;
  fileName?: string;
  filePath?: string;
  filetype?: string;
  sequenceNo?: number;
  isActive: boolean;
}

export interface StandardNestingFormData {
  itemId: number;
  mainPartId: number;
  childPartId: number;
  pattenName: string;
  pattenType: string;
  itemName: string;
  flag: string;
  fileName: string;
  pathSrc: string;
  filePath: string;
  filetype: string;
  sequenceNo: number;
  isActive: boolean;
  nestingId?: number;
}

export interface StandardNestingFilters {
  search?: string;
  pattenName?: string;
  itemName?: string;
  pattenType?: string;
  isActive?: boolean;
}
