export interface StageCycleTimeDto {
  stageId: number;
  stageName?: string;
  stageDescription?: string;
  cycleTime: number;
  isActive: boolean;
}

export interface StageCycleTimeFormData {
  stageName: string;
  stageDescription: string;
  cycleTime: number;
  isActive: boolean;
  stageId?: number;
}

export interface StageCycleTimeFilters {
  search?: string;
  stageName?: string;
  isActive?: boolean;
}

export interface StageCycleTimeListResponse {
  stageCycleTimes: StageCycleTimeDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
