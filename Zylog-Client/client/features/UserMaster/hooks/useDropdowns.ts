import { useQuery } from "@tanstack/react-query";
import { helpService, CompanyDropdownDto, BranchDropdownDto, WarehouseDropdownDto } from "../../Help/services/helpService";

export const useCompanyDropdown = () => {
  return useQuery({
    queryKey: ["companyDropdown"],
    queryFn: () => helpService.getCompanyDropdown(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useBranchDropdown = (companyId?: number) => {
  return useQuery({
    queryKey: ["branchDropdown", companyId],
    queryFn: () => helpService.getBranchDropdown(companyId),
    enabled: !!companyId, // Only fetch when companyId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useWarehouseDropdown = (search?: string) => {
  return useQuery({
    queryKey: ["warehouseDropdown", search],
    queryFn: () => helpService.getWarehouseDropdown(search),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export type { CompanyDropdownDto, BranchDropdownDto, WarehouseDropdownDto };
