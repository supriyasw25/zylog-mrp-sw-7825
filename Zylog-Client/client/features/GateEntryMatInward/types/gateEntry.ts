export interface GateEntry {
  id: string;
  gateEntryId: string; // User-facing Gate Entry ID
  
  // Basic Information
  document: string;
  documentNo: string;
  supplierCode: string;
  supplierName: string;
  documentPostingDate: string;
  supplierInvoiceAmount: number;
  typeOfInward: string;
  baseDocumentNo: string;
  grossWeightOfVehicle: number;
  driverName: string;
  driverContactNo: string;
  lrNo: string;
  lrDate: string;
  branch: string;
  
  // Right side fields
  no: string;
  docDate: string;
  inTime: string;
  outDate: string;
  transporterName: string;
  vehicleNo: string;
  employeeName: string;
  departmentName: string;
  observation: string;
  grossWtOfEmptyVehicle: number;
  photoOfMaterial: string;
  photoOfVehicleNo: string;
  
  // Additional metadata
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface GateEntryFormData {
  // Basic Information
  document: string;
  documentNo: string;
  supplierCode: string;
  supplierName: string;
  documentPostingDate: string;
  supplierInvoiceAmount: number;
  typeOfInward: string;
  baseDocumentNo: string;
  grossWeightOfVehicle: number;
  driverName: string;
  driverContactNo: string;
  lrNo: string;
  lrDate: string;
  branch: string;
  
  // Right side fields
  no: string;
  docDate: string;
  inTime: string;
  outDate: string;
  transporterName: string;
  vehicleNo: string;
  employeeName: string;
  departmentName: string;
  observation: string;
  grossWtOfEmptyVehicle: number;
  photoOfMaterial: string;
  photoOfVehicleNo: string;
  
  isActive: boolean;
  id?: string; // Internal, optional for form
}

export interface GateEntryItem {
  id: string;
  code: string;
  description: string;
  baseQty: number;
  actualQty: number;
  freeText: string;
}

export interface GateEntryWithItems extends GateEntry {
  items: GateEntryItem[];
}

export interface GateEntryFormDataWithItems extends GateEntryFormData {
  items: Omit<GateEntryItem, 'id'>[];
}
