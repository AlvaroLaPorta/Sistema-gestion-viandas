const pedidoService = require('../services/pedido.service');

const listar = async (req, res) => {
  const { limit, offset, ...filters } = req.query;
  const result = await pedidoService.listarPedidos(req.user, { limit, offset, ...filters });
  res.json({
    data: result.rows,
    total: result.count,
    limit: parseInt(limit) || 10,
    offset: parseInt(offset) || 0,
    hasMore: (parseInt(offset) || 0) + result.rows.length < result.count
  });
};

const obtener = async (req, res) => {
  const pedido = await pedidoService.obtenerPedido(Number(req.params.id), req.user);
  res.json(pedido);
};

const crear = async (req, res) => {
  const pedido = await pedidoService.crearPedido({
    usuarioId: req.user.id,
    menuId: req.body.menuId,
    cantidad: req.body.cantidad,
    puntoEntrega: req.body.puntoEntrega,
    turno: req.body.turno,
    observaciones: req.body.observaciones
  });
  res.status(201).json(pedido);
};

const actualizar = async (req, res) => {
  const pedido = await pedidoService.actualizarPedido(
    Number(req.params.id),
    req.user,
    req.body
  );
  res.json(pedido);
};

const cambiarEstadoPedido = async (req, res) => {
  const pedido = await pedidoService.cambiarEstadoPedido({
    pedidoId: Number(req.params.id),
    estado: req.body.estado,
    usuarioId: req.user.id
  });
  res.json(pedido);
};

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  cambiarEstadoPedido
};
