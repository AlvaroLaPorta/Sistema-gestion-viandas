const { calcularCuposDiarios } = require('../services/cuposService');

function listarPedidos(req, res) {
  res.json({ data: [] });
}

function crearPedido(req, res) {
  res.status(201).json({ message: 'Pedido recibido', data: req.body || {} });
}

function resumenPedidos(req, res) {
  const cuposDisponibles = Number(req.query.cuposDisponibles || 0);
  const pedidosConfirmados = Number(req.query.pedidosConfirmados || 0);
  const pedidosPendientes = Number(req.query.pedidosPendientes || 0);

  res.json({
    cuposDisponibles,
    pedidosConfirmados,
    pedidosPendientes,
    cuposRestantes: calcularCuposDiarios({
      cuposDisponibles,
      pedidosConfirmados,
      pedidosPendientes,
    }),
  });
}

module.exports = {
  listarPedidos,
  crearPedido,
  resumenPedidos,
};