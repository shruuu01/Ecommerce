import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token if available
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
};

// Product APIs
export const productAPI = {
  getAll: (search = '', category = '') => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    return API.get('/products', { params });
  },
  getById: (id) => API.get(`/products/${id}`),
  create: (productData) => API.post('/products', productData),
  update: (id, productData) => API.put(`/products/${id}`, productData),
  delete: (id) => API.delete(`/products/${id}`),
};

// Cart APIs
export const cartAPI = {
  get: () => API.get('/cart'),
  addItem: (productId, quantity = 1) => 
    API.post(`/cart/items?productId=${productId}&quantity=${quantity}`),
  updateQuantity: (itemId, quantity) => 
    API.put(`/cart/items/${itemId}?quantity=${quantity}`),
  removeItem: (itemId) => API.delete(`/cart/items/${itemId}`),
};

// Order APIs
export const orderAPI = {
  place: (orderData) => API.post('/orders', orderData),
  getHistory: () => API.get('/orders'),
  getAllAdmin: () => API.get('/orders/all'),
  updateStatus: (orderId, status) => 
    API.put(`/orders/${orderId}/status?status=${status}`),
};

// User Profile APIs
export const userAPI = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (profileData) => API.put('/users/profile', profileData),
};

export default API;
