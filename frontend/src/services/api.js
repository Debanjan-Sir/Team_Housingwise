// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Only redirect if not already on login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const loginAPI = (data) => API.post('/auth/login', data);
export const registerAPI = (data) => API.post('/auth/register', data);
export const getMeAPI = () => API.get('/auth/me');

// Products
export const getProductsAPI = (params) => API.get('/products', { params });
export const getProductByIdAPI = (id) => API.get(`/products/${id}`);
export const createProductAPI = (formData) =>
  API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProductAPI = (id, formData) =>
  API.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteProductAPI = (id) => API.delete(`/products/${id}`);
export const updateProductStatusAPI = (id, status) =>
  API.patch(`/products/${id}/status`, { status });
export const getMyListingsAPI = () => API.get('/products/user/my-listings');

// Users
export const getUserProfileAPI = (id) => API.get(`/users/${id}`);
export const updateProfileAPI = (data) => API.put('/users/profile', data);

// Wishlist
export const getWishlistAPI = () => API.get('/wishlist');
export const addToWishlistAPI = (productId) => API.post('/wishlist', { productId });
export const removeFromWishlistAPI = (productId) => API.delete(`/wishlist/${productId}`);

// Conversations
export const getConversationsAPI = () => API.get('/conversations');
export const createConversationAPI = (data) => API.post('/conversations', data);
export const sendMessageAPI = (id, text) => API.post(`/conversations/${id}/message`, { text });

// Reports
export const createReportAPI = (data) => API.post('/reports', data);

// Admin
export const getAdminStatsAPI = () => API.get('/admin/stats');
export const getAdminUsersAPI = () => API.get('/admin/users');
export const suspendUserAPI = (id) => API.patch(`/admin/users/${id}/suspend`);
export const getAdminListingsAPI = () => API.get('/admin/listings');
export const deleteAdminListingAPI = (id) => API.delete(`/admin/listings/${id}`);
export const getAdminReportsAPI = () => API.get('/admin/reports');
export const updateReportStatusAPI = (id, status) => API.patch(`/admin/reports/${id}`, { status });

export default API;

