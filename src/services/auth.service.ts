import api from './api';

export const authService = {
  login: async (credentials: any) => {
    // According to auth.routes.js: router.post("/login", authController.login);
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  signup: async (userData: any) => {
    // According to auth.routes.js: router.post("/signup", authController.signup);
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (data: any) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  }
};
