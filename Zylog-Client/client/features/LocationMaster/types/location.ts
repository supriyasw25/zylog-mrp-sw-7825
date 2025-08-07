export interface LocationDto {
  locationId: number;
  locationCode: number;
  name?: string;
  street?: string;
  block?: string;
  zipCode?: string;
  city?: string;
  country_Region?: string;
  state?: string;
  building_Floor_Room?: string;
  isActive: boolean;
}

export interface LocationFormData {
  locationCode: number;
  name: string;
  street: string;
  block: string;
  zipCode: string;
  city: string;
  country_Region: string;
  state: string;
  building_Floor_Room: string;
  isActive: boolean;
  locationId?: number;
}

export interface LocationFilters {
  search?: string;
  city?: string;
  country_Region?: string;
  isActive?: boolean;
}
