export interface Company {
  id: string;
  companyId: string; // User-facing Company ID
  companyName: string;
  description?: string;
  industry: string;
  city: string;
  countryRegion: string;
  printingHeader: string;
  address: string;
  telephoneNumber1: string;
  email: string;
  website: string;
  foundedYear: number;
  employeeCount: number;
  revenue: string;
  ceo: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface CompanyFormData {
  companyId: string;
  companyName: string;
  address: string;
  countryRegion: string;
  printingHeader: string;
  telephoneNumber1: string;
  isActive: boolean;
  id?: string; // Internal, optional for form
}
