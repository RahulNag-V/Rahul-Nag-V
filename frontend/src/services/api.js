import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ERR_NETWORK') {
      return Promise.reject(new Error('Backend unavailable. Please start the API server.'));
    }
    return Promise.reject(error);
  }
);

export const dashboardAPI = {
  getStats: (params) => apiClient.get('/api/dashboard', { params }).then(res => res.data),
  clearData: () => apiClient.delete('/api/dashboard/clear').then(res => res.data),
};

export const trafficAPI = {
  getTraffic: (params) => apiClient.get('/api/traffic', { params }).then(res => res.data),
  getTrafficDetails: (id) => apiClient.get(`/api/traffic/${id}`).then(res => res.data),
};

export const alertsAPI = {
  getAlerts: (params) => apiClient.get('/api/alerts', { params }).then(res => res.data),
  getAlertDetails: (id) => apiClient.get(`/api/alerts/${id}`).then(res => res.data),
  updateStatus: (id, status) => apiClient.patch(`/api/alerts/${id}/status`, { status }).then(res => res.data),
};

export const analysisAPI = {
  uploadPcap: (file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/api/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    }).then(res => res.data);
  },
  getHistory: () => apiClient.get('/api/analysis').then(res => res.data),
  getDetails: (id) => apiClient.get(`/api/analysis/${id}`).then(res => res.data),
};

export const modelAPI = {
  getMetrics: () => apiClient.get('/api/model/metrics').then(res => res.data),
};

export default apiClient;
