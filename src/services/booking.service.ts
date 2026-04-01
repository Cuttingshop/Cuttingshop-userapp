import api from './api';

export const bookingService = {
  // router.post("/slots/:slotId/lock", requireAuth, bookingController.lockSlotForPayment);
  lockSlot: async (slotId: string) => {
    const response = await api.post(`/booking/slots/${slotId}/lock`);
    return response.data;
  },

  // router.post("/slots/:slotId/release", requireAuth, bookingController.releaseSlotLock);
  releaseSlot: async (slotId: string) => {
    const response = await api.post(`/booking/slots/${slotId}/release`);
    return response.data;
  },

  // router.post("/", requireAuth, bookingController.createBooking);
  createBooking: async (bookingData: any) => {
    const response = await api.post('/booking', bookingData);
    return response.data;
  },

  // router.get("/me", requireAuth, bookingController.listMyBookings);
  getMyBookings: async () => {
    const response = await api.get('/booking/me');
    return response.data;
  },

  // router.get("/:bookingId", requireAuth, bookingController.getMyBookingDetails);
  getBookingDetails: async (bookingId: string) => {
    const response = await api.get(`/booking/${bookingId}`);
    return response.data;
  }
};
