import axios from 'axios';
import { getToken } from './auth.service';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginRequest = (credentials) => api.post('/auth/login', credentials);
export const getMenus = (params = {}) => api.get('/menus', { params });
export const getUsuarios = () => api.get('/usuarios');
export const getPedidos = (params = {}) => api.get('/pedidos', { params });
export const getPedido = (id) => api.get(`/pedidos/${id}`);
export const createPedido = (data) => api.post('/pedidos', data);
export const updatePedidoEstado = (id, estado) => api.patch(`/pedidos/${id}/estado`, { estado });

export default api;
