import api from './api';

export const shopService = {
  // router.get("/", shopController.listShops);
  getShops: async (params?: any) => {
    const response = await api.get('/shop', { params });
    return response.data;
  },

  // router.get("/:shopId", shopController.getShopDetails);
  getShopDetails: async (shopId: string) => {
    const response = await api.get(`/shop/${shopId}`);
    return response.data;
  },

  // router.get("/:shopId/slots", shopController.getShopSlots);
  getShopSlots: async (shopId: string, date?: string) => {
    const response = await api.get(`/shop/${shopId}/slots`, { params: { date } });
    return response.data;
  }
};
