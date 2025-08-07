export interface GateEntryOutwardForGoods {
  id: string;
  gateEntryId: string;
  
  // Basic Information
  document: string;
  documentNo: string;
  series: string;
  docDate: string;
  arInvoiceNo: string;
  destinationType: string;
  vehicle: string;
  vehicleNo: string;
  nameOfEmployee: string;
  photoOfVehicleNo: string;
  photoOfMaterial: string;
  
  // Right side fields
  docNum: string;
  outTime: string;
  customerName: string;
  destinationName: string;
  transporterName: string;
  departmentName: string;
  driverContactNo: string;
  grossWeightOfVehicle: number;
  driverName: string;
  branch: string;
  
  // Metadata
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
  
  // Remarks
  remark: string;
}

export interface GateEntryOutwardForGoodsFormData {
  // Basic Information
  document: string;
  documentNo: string;
  series: string;
  docDate: string;
  arInvoiceNo: string;
  destinationType: string;
  vehicle: string;
  vehicleNo: string;
  nameOfEmployee: string;
  photoOfVehicleNo: string;
  photoOfMaterial: string;
  
  // Right side fields
  docNum: string;
  outTime: string;
  customerName: string;
  destinationName: string;
  transporterName: string;
  departmentName: string;
  driverContactNo: string;
  grossWeightOfVehicle: number;
  driverName: string;
  branch: string;
  
  // Remarks
  remark: string;
  
  isActive: boolean;
  id?: string;
}

export interface GateEntryOutwardItem {
  id: string;
  code: string;
  description: string;
  baseQty: number;
  actualQty: number;
  freeText: string;
}

export interface GateEntryOutwardWithItems extends GateEntryOutwardForGoods {
  items: GateEntryOutwardItem[];
}

export interface GateEntryOutwardFormDataWithItems extends GateEntryOutwardForGoodsFormData {
  items: Omit<GateEntryOutwardItem, 'id'>[];
}
