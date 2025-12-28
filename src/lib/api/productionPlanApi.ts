import { ProductionPlanApi } from "@/lib/api/generated"; 
import { getConfiguration } from "@/lib/apiClient"; 

function getApi() { 
  return new ProductionPlanApi(getConfiguration()); 
}

export const productionPlanApi = {
  getAll: async () => {
    return await getApi().productionPlanReadItems();
  },
};
