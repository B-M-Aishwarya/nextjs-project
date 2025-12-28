import { ProductApi } from "@/lib/api/generated"; 
import { getConfiguration } from "@/lib/apiClient"; 

function getApi() { 
  return new ProductApi(getConfiguration()); 
}

export const productApi = {
  getAll: async (page = 1, size = 10) => {
    return await getApi().productReadItems({ page, size });
  },

  getById: async (itemId: number) => {
    return await getApi().productReadItem({ itemId });
  },

  create: async (productInput: any) => {
    return await getApi().productCreateItem({ productInput });
  },

  update: async (itemId: number, productInput: any) => {
    return await getApi().productUpdateItem({ itemId, productInput });
  },

  delete: async (itemId: number) => {
    return await getApi().productDeleteItem({ itemId });
  },
};
