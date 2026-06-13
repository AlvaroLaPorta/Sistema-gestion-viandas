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

export const loginRequest = (credentials) => api.post('/autenticacion/iniciar-sesion', credentials);
export const registerRequest = (userData) => api.post('/autenticacion/registrar-usuario', userData);
export const getMenus = (params = {}) => api.get('/catalogo-de-viandas/listar-menus', { params });
export const getUsuarios = () => api.get('/usuarios-del-sistema');
export const getResumen = () => api.get('/pedidos-de-viandas/resumen-administrativo');
export const getPedidos = (params = {}) => api.get('/pedidos-de-viandas/listar-pedidos', { params });
export const getPedido = (id) => api.get(`/pedidos-de-viandas/detalle-pedido/${id}`);
export const createPedido = (data) => api.post('/pedidos-de-viandas/crear-nuevo-pedido', data);
export const updatePedido = (id, data) => api.patch(`/pedidos-de-viandas/actualizar-pedido/${id}`, data);
export const updatePedidoEstado = (id, estado) => api.patch(`/pedidos-de-viandas/cambiar-estado-del-pedido/${id}`, { estado });

export default api;
