const pedidoService = require('../services/pedido.service');

const listar = async (req, res) => {
  const { limit, offset, ...filters } = req.query;
  const result = await pedidoService.listarPedidos(req.usuario, { limit, offset, ...filters });
  res.json({
    data: result.rows,
    total: result.count,
    limit: parseInt(limit) || 10,
    offset: parseInt(offset) || 0,
    hasMore: (parseInt(offset) || 0) + result.rows.length < result.count
  });
};

const obtener = async (req, res) => {
  const pedido = await pedidoService.obtenerPedido(Number(req.params.id), req.usuario);
  res.json(pedido);
};

const crear = async (req, res) => {
  const pedido = await pedidoService.crearPedido({
    usuarioId: req.usuario.id,
    menuId: req.body.menuId,
    cantidad: req.body.cantidad
  });
  res.status(201).json(pedido);
};

const cambiarEstadoPedido = async (req, res) => {
  const pedido = await pedidoService.cambiarEstadoPedido({
    pedidoId: Number(req.params.id),
    estado: req.body.estado,
    usuarioId: req.usuario.id
  });
  res.json(pedido);
};

module.exports = {
  listar,
  obtener,
  crear,
  cambiarEstadoPedido
};
