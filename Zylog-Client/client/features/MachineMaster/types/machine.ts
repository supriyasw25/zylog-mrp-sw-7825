export interface MachineDto {
  machineId: number;
  machineName?: string;
  serialNumber?: string;
  machineModel?: string;
  location?: string;
  specification?: string;
  isActive: boolean;
}

export interface MachineFormData {
  machineName: string;
  serialNumber: string;
  machineModel: string;
  location: string;
  specification: string;
  isActive: boolean;
  machineId?: number;
}

export interface MachineFilters {
  search?: string;
  machineName?: string;
  serialNumber?: string;
  machineModel?: string;
  isActive?: boolean;
}
