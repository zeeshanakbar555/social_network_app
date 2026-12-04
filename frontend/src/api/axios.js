import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://social-network-gkklje4qz-zeeshan-cc3d.vercel.app/v1/,
  withCredentials: true,
});

// Send token in header too (cross-site cookies can be blocked by some browsers)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
