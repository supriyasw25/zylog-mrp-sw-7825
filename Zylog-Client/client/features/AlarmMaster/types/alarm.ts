export interface AlarmDto {
  alarmId: number;
  alarmName: string;
  parameterName: string;
  min: number;
  max: number;
  machineId: number;
  machineName: string;
  isActive: boolean;
}

export interface AlarmFormData {
  alarmName: string;
  parameterName: string;
  min: number;
  max: number;
  machineId: number;
  isActive: boolean;
  alarmId?: number;
}

export interface AlarmFilters {
  search?: string;
  machineName?: string;
  isActive?: boolean;
}
