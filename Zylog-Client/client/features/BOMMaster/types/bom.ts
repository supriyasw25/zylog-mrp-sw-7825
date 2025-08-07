export interface BOMDto {
  bomId: number;
  itemId: number;
  parentItemId: number;
  quantity: number;
  isActive: boolean;
  itemNo: string;
  parentItemNo: string;
}

export interface BOMFormData {
  itemId: number;
  parentItemId: number;
  quantity: number;
  isActive: boolean;
  bomId?: number;
}

export interface BOMFilters {
  search?: string;
  itemNo?: string;
  parentItemNo?: string;
  isActive?: boolean;
}

export interface ItemDropdownItem {
  id: number;
  name: string;
  itemCode?: string;
}
