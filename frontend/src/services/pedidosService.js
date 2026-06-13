import api from './api';

export async function listarPedidos() {
  const response = await api.get('/pedidos-de-viandas/listar-pedidos');
  return response.data;
}

export async function crearPedido(data) {
  const response = await api.post('/pedidos-de-viandas/crear-nuevo-pedido', data);
  return response.data;
}