import { useQuery } from "@tanstack/react-query";
import { helpService } from "../services/helpService";

export function useItemDropdown(search?: string) {
  return useQuery({
    queryKey: ["itemDropdown", search],
    queryFn: () => helpService.getItemDropdown(search),
  });
}
