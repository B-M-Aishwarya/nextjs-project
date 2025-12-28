import { useQuery } from "@tanstack/react-query";
import { customerApi } from "@/lib/api/customerApi";

export function useCustomer(page = 1, size = 10) {
  return useQuery({
    queryKey: ["customers", page, size],
    queryFn: () => customerApi.getAll(page, size),
  });
}
