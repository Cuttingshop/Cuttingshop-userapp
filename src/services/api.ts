import axios from 'axios';

// The URL defined in Phase 2
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to attach JWT if we're logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('manabarber_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercept responses to handle 401s universally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logic to bounce user back to login if they are Unauthorized
      localStorage.removeItem('manabarber_token');
      // We'll rely on our React AuthContext to observe the token absence usually, 
      // but a hard refresh clears dirty state if needed:
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
