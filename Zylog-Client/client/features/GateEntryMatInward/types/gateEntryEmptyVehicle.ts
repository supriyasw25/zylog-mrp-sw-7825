export interface GateEntryEmptyVehiclePickup {
  id: string;
  gateEntryId: string;
  
  // Basic Information
  series: string;
  gatePassNo: string;
  docDate: string;
  inTime: string;
  branch: string;
  
  // Transporter and Vehicle Details
  transporterName: string;
  vehicleNo: string;
  gstNo: string;
  driverName: string;
  driverContactNo: string;
  grossWeightOfVehicle: number;
  grWtOfEmptyVehicle: number;
  photoOfEmptyVehicle: string;
  photoOfVehicleNo: string;
  photoOfMaterial: string;
  
  // Employee and Department Info
  employeeName: string;
  departmentName: string;
  observation: string;
  
  // Additional Fields
  arInvoiceNo: string;
  customerName: string;
  destinationType: string;
  destinationName: string;
  outTime: string;
  
  // Metadata
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
  
  // Remarks
  remark: string;
}

export interface GateEntryEmptyVehiclePickupFormData {
  // Basic Information
  series: string;
  gatePassNo: string;
  docDate: string;
  inTime: string;
  branch: string;
  
  // Transporter and Vehicle Details
  transporterName: string;
  vehicleNo: string;
  gstNo: string;
  driverName: string;
  driverContactNo: string;
  grossWeightOfVehicle: number;
  grWtOfEmptyVehicle: number;
  photoOfEmptyVehicle: string;
  photoOfVehicleNo: string;
  photoOfMaterial: string;
  
  // Employee and Department Info
  employeeName: string;
  departmentName: string;
  observation: string;
  
  // Additional Fields
  arInvoiceNo: string;
  customerName: string;
  destinationType: string;
  destinationName: string;
  outTime: string;
  
  // Remarks
  remark: string;
  
  isActive: boolean;
  id?: string;
}

export type GateEntryType = 'material-inward' | 'empty-vehicle-pickup' | 'material-outward';

export interface GateEntryTab {
  id: GateEntryType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}
