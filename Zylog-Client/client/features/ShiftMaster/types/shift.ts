export interface ShiftDto {
  shiftId: number;
  shiftName?: string;
  shiftFrom: string; // date-time
  shiftTo: string; // date-time
  isActive: boolean;
}

export interface ShiftFormData {
  shiftName: string;
  shiftFrom: string;
  shiftTo: string;
  isActive: boolean;
  shiftId?: number;
}

export interface ShiftFilters {
  search?: string;
  isActive?: boolean;
}
