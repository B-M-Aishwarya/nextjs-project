"use client";
import { useQuery } from "@tanstack/react-query";
import { productionPlanApi } from "@/lib/api/productionPlanApi";

export function useProductionPlan() {
  return useQuery({
    queryKey: ["productionPlans"],
    queryFn: productionPlanApi.getAll,
  });
}
