import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (name, email, password, confirmPassword) =>
    api.post('/auth/register', { name, email, password, confirmPassword }),
  login: (email, password, role = 'user') =>
    api.post('/auth/login', { email, password, role }),
  getCurrentUser: () =>
    api.get('/auth/me'),
  logout: () =>
    api.post('/auth/logout')
};

export const cropAPI = {
  createCrop: (cropData) =>
    api.post('/crops', cropData),
  getAllCrops: () =>
    api.get('/crops'),
  getCropById: (id) =>
    api.get(`/crops/${id}`),
  updateCrop: (id, cropData) =>
    api.put(`/crops/${id}`, cropData),
  deleteCrop: (id) =>
    api.delete(`/crops/${id}`),
  getCropSummary: () =>
    api.get('/crops/summary')
};

export const reminderAPI = {
  createReminder: (reminderData) =>
    api.post('/reminders', reminderData),
  getAllReminders: () =>
    api.get('/reminders'),
  getUpcomingReminders: (days = 7) =>
    api.get(`/reminders/upcoming?days=${days}`),
  updateReminder: (id, reminderData) =>
    api.put(`/reminders/${id}`, reminderData),
  deleteReminder: (id) =>
    api.delete(`/reminders/${id}`),
  completeReminder: (id) =>
    api.patch(`/reminders/${id}/complete`)
};

export const aiAPI = {
  analyzeImage: (imageFile, cropId) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    if (cropId) formData.append('cropId', cropId);
    
    return api.post('/ai/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getAnalysisHistory: () =>
    api.get('/ai/history')
};

export default api;
