import { useQuery } from "@tanstack/react-query";
import { helpService } from "../services/helpService";

export function useLocationDropdown(search?: string) {
  return useQuery({
    queryKey: ["locationDropdown", search],
    queryFn: () => helpService.getLocationDropdown(search),
  });
}
