export interface CompanyDropdownItem {
  companyId: number | string;
  companyName: string;
  address: string | null;
  countryRegion: string | null;
  printingHeader: string | null;
  telephoneNumber1: string | null;
  isActive: boolean;
}
