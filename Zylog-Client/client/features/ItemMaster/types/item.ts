export interface ItemDto {
  itemId: number;
  companyId?: number;
  companyName?: string; // Added for UI display purposes
  itemNo?: string;
  itemDescription?: string;
  foreignName?: string;
  itemGroup: number;
  itemGrpName?: string;
  taxLiable?: string;
  purchasingItem?: string;
  salesItem?: string;
  inventoryItem?: string;
  defaultWarehouse?: string;
  purchasingUoM?: string;
  itemsperPurchasingUnit: number;
  minimumInventoryLevel: number;
  maximumInventoryLevel: number;
  salesUoM?: string;
  noofItemsperSalesUnit?: string;
  valuationMethod?: string;
  manageBatchNo?: string;
  active?: string;
  activeFrom: string;
  activeTo: string;
  inactive?: string;
  inactiveFrom: string;
  inactiveTo: string;
  itemType?: string;
  issueMethod?: string;
  inventoryUoM?: string;
  planningMethod?: string;
  procurementMethod?: string;
  orderInterval?: string;
  orderMultiple: number;
  minimumOrderQuantity: number;
  leadTime: string;
  chapterID: number;
  hsnCode?: string;
  subgroup?: string;
  subgrpName?: string;
  uoMFactorinKgs: number;
  uoMFactorinSqMeter: number;
  length?: string;
  width?: string;
  thickness: number;
  inCmgQC?: string;
  inProcessQC?: string;
  outgngQC?: string;
  genericName?: string;
  sampleSize: number;
  scrapitem?: string;
  qaStatus: number;
  density: number;
  texture?: string;
  isActive: boolean;
}

export interface ItemFormData {
  itemId?: number;
  companyId?: number;
  itemNo: string;
  itemDescription: string;
  foreignName?: string;
  itemGroup: number;
  itemGrpName?: string;
  taxLiable?: string;
  purchasingItem?: string;
  salesItem?: string;
  inventoryItem?: string;
  defaultWarehouse?: string;
  purchasingUoM?: string;
  itemsperPurchasingUnit: number;
  minimumInventoryLevel: number;
  maximumInventoryLevel: number;
  salesUoM?: string;
  noofItemsperSalesUnit?: string;
  valuationMethod?: string;
  manageBatchNo?: string;
  active?: string;
  activeFrom?: string;
  activeTo?: string;
  inactive?: string;
  inactiveFrom?: string;
  inactiveTo?: string;
  itemType?: string;
  issueMethod?: string;
  inventoryUoM?: string;
  planningMethod?: string;
  procurementMethod?: string;
  orderInterval?: string;
  orderMultiple: number;
  minimumOrderQuantity: number;
  leadTime?: string;
  chapterID?: number;
  hsnCode?: string;
  subgroup?: string;
  subgrpName?: string;
  uoMFactorinKgs: number;
  uoMFactorinSqMeter: number;
  length?: string;
  width?: string;
  thickness: number;
  inCmgQC?: string;
  inProcessQC?: string;
  outgngQC?: string;
  genericName?: string;
  sampleSize: number;
  scrapitem?: string;
  qaStatus?: number;
  density: number;
  texture?: string;
  isActive: boolean;
}

export interface ItemFilters {
  search?: string;
  itemGrpName?: string;
  isActive?: boolean;
}

// Bulk Upload and Validation Types
export interface BulkUploadBatch {
  batchId: string;
  batchNumber: string;
  createdBy: string;
  createdDate: string;
  totalRecords: number;
  validRecords: number;
  errorRecords: number;
  status: 'pending' | 'validated' | 'processed' | 'error';
}

export interface BatchRecord {
  id: string;
  errorFlag: 'valid' | 'error';
  itemCode: string;
  description: string;
  category: string;
  validationErrors?: string[];
  data?: Partial<ItemDto>;
}

export interface BulkUploadValidationResponse {
  batch: BulkUploadBatch;
  records: BatchRecord[];
  errorSummary?: {
    [key: string]: number;
  };
}
