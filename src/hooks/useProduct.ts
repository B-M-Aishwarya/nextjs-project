"use client";
import { useQuery } from "@tanstack/react-query";
import { productApi } from "@/lib/api/productApi";

export function useProduct(page = 1, size = 10) {
  return useQuery({
    queryKey: ["products", page, size],
    queryFn: () => productApi.getAll(page, size),
  });
}
