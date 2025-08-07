export interface PalletDto {
  palletId: number;
  palletNumber?: string;
  palletName?: string;
  status?: string;
  isActive: boolean;
}

export interface PalletFormData {
  palletNumber: string;
  palletName: string;
  status: string;
  isActive: boolean;
  palletId?: number;
}

export interface PalletFilters {
  search?: string;
  palletNumber?: string;
  palletName?: string;
  status?: string;
  isActive?: boolean;
}

export interface PalletListResponse {
  pallets: PalletDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
