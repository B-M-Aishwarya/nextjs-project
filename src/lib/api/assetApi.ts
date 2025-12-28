import { AssetApi } from "@/lib/api/generated"; 
import { getConfiguration } from "@/lib/apiClient"; 
function getApi() { 
  return new AssetApi(getConfiguration()); 
}

export const assetApi = {
  getAll: async (page = 1, size = 10) => {
    return await getApi().assetReadItems({ page, size });
  },

  getById: async (itemId: number) => {
    return await getApi().assetReadItem({ itemId });
  },

  create: async (asset: any) => {
    return await getApi().assetCreateItem({ asset });
  },

  update: async (itemId: number, asset: any) => {
    return await getApi().assetUpdateItem({ itemId, asset });
  },

  delete: async (itemId: number) => {
    return await getApi().assetDeleteItem({ itemId });
  },
};
