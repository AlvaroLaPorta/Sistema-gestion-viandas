const pedidoService = require('../services/pedido.service');

const listar = async (req, res) => {
  const pedidos = await pedidoService.listarPedidos(req.usuario, req.query);
  res.json(pedidos);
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
