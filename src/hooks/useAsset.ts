"use client";
import { useQuery } from "@tanstack/react-query";
import { assetApi } from "@/lib/api/assetApi";

export function useAsset(page = 1, size = 10) {
  return useQuery({
    queryKey: ["assets", page, size],
    queryFn: () => assetApi.getAll(page, size),
  });
}
