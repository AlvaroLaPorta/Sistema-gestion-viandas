import api from './api';

export async function listarPedidos() {
  const response = await api.get('/pedidos');
  return response.data;
}

export async function crearPedido(data) {
  const response = await api.post('/pedidos', data);
  return response.data;
}