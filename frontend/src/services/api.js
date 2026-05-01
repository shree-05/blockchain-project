import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Athlete API endpoints
export const athleteAPI = {
  // ✅ FIXED: Directly send FormData (no re-creation)
  register: (data) => {
    return api.post('/athletes/register', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get all athletes
  getAll: (params = {}) => api.get('/athletes', { params }),

  // Get athlete by ID
  getById: (id) => api.get(`/athletes/${id}`),

  // Get athlete by wallet address
  getByWallet: (walletAddress) => api.get(`/athletes/wallet/${walletAddress}`),

  // Update athlete
  update: (id, data) => api.put(`/athletes/${id}`, data),

  // Update athlete revenue
  updateRevenue: (id, amount) => api.put(`/athletes/${id}/revenue`, { amount }),

  // Verify athlete
  verify: (id) => api.put(`/athletes/${id}/verify`),
};

// User API endpoints
export const userAPI = {
  getOrCreate: (walletAddress) => api.post('/users/get-or-create', { walletAddress }),
  getByWallet: (walletAddress) => api.get(`/users/wallet/${walletAddress}`),
  invest: (data) => api.post('/users/invest', data),
  sellTokens: (data) => api.post('/users/sell', data),
  getPortfolio: (walletAddress) => api.get(`/users/portfolio/${walletAddress}`),
  getHistory: (walletAddress) => api.get(`/users/history/${walletAddress}`),
};

export default api;

// Health check
export const healthCheck = () => api.get('/health');
