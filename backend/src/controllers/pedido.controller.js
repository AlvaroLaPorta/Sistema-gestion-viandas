const pedidoService = require('../services/pedido.service');

const listar = async (req, res) => {
  const { limit, offset, page, sortBy, order, ...filters } = req.query;
  const result = await pedidoService.listarPedidos(req.user, { limit, offset, page, sortBy, order, ...filters });
  res.json({
    data: result.rows,
    total: result.count,
    limit: parseInt(limit) || 10,
    offset: parseInt(offset) || 0,
    page: parseInt(page) || 1,
    hasMore: ((parseInt(page) || 1) * (parseInt(limit) || 10)) < result.count
  });
};

const obtenerResumen = async (req, res) => {
  const resumen = await pedidoService.obtenerResumen();
  res.json(resumen);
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
    usuario: req.user
  });
  res.json(pedido);
};

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  cambiarEstadoPedido,
  obtenerResumen
};
