import { CustomerApi } from "@/lib/api/generated"; 
import { getConfiguration } from "@/lib/apiClient"; 

function getApi() { 
  return new CustomerApi(getConfiguration()); 
}

export const customerApi = {
  getAll: async (page = 1, size = 10) => {
    return await getApi().customerReadItems({ page, size });
  },

  getById: async (itemId: number) => {
    return await getApi().customerReadItem({ itemId });
  },

  create: async (customer: any) => {
    return await getApi().customerCreateItem({ customer });
  },

  update: async (itemId: number, customer: any) => {
    return await getApi().customerUpdateItem({ itemId, customer });
  },

  delete: async (itemId: number) => {
    return await getApi().customerDeleteItem({ itemId });
  },
};
