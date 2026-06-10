const pedidoRepository = require('../repositories/PedidoRepository');
const { calcularCuposDiarios, calcularTotalPedido } = require('../services');

async function listarPedidos(req, res, next) {
  try {
    const pedidos = await pedidoRepository.findAll();
    res.json({ data: pedidos });
  } catch (error) {
    next(error);
  }
}

async function crearPedido(req, res, next) {
  try {
    const payload = req.body || {};
    const pedido = await pedidoRepository.create({
      ...payload,
      total: calcularTotalPedido(payload.cantidad, payload.precioUnitario),
    });

    res.status(201).json({ message: 'Pedido creado', data: pedido });
  } catch (error) {
    next(error);
  }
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