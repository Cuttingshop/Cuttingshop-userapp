import api from './api';

export const profileService = {
  // router.get("/", requireAuth, profileController.getProfile);
  getProfile: async () => {
    const response = await api.get('/profile');
    return response.data;
  },

  // router.put("/", requireAuth, profileController.updateProfile);
  updateProfile: async (profileData: any) => {
    const response = await api.put('/profile', profileData);
    return response.data;
  },

  // router.get("/photos", requireAuth, profileController.getMyPhotos); (assuming this exists)
  getMyPhotos: async () => {
    const response = await api.get('/profile/photos');
    return response.data;
  }
};
