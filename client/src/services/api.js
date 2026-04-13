import axios from 'axios';

const API_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Venues API
export const venuesAPI = {
  getNearby: (lat, lng, radius, category) => 
    api.get('/venues/nearby', { params: { lat, lng, radius, category } }),
  getById: (id) => api.get(`/venues/${id}`),
  search: (query, lat, lng, radius) => 
    api.get(`/venues/search/${query}`, { params: { lat, lng, radius } }),
  create: (venueData) => api.post('/venues', venueData),
};

// Products API
export const productsAPI = {
  search: (query, lat, lng, radius, category, sortBy) => 
    api.get('/products/search', { params: { q: query, lat, lng, radius, category, sortBy } }),
  getByVenue: (venueId) => api.get(`/products/venue/${venueId}`),
  create: (productData) => api.post('/products', productData),
  verify: (productId, price) => api.post(`/products/${productId}/verify`, { price }),
};

// Users API
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  getLeaderboard: () => api.get('/users/leaderboard'),
  updateProfile: (userData) => api.put('/users/profile', userData),
};

// Upload API
export const uploadAPI = {
  uploadImage: (formData) => 
    api.post('/uploads/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default api;
