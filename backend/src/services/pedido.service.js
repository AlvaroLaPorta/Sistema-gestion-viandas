const { sequelize } = require('../models');
const menuRepository = require('../repositories/menu.repository');
const pedidoRepository = require('../repositories/pedido.repository');
const historialRepository = require('../repositories/historial.repository');
const AppError = require('../utils/AppError');

const estadosValidos = ['pendiente', 'confirmado', 'cancelado'];

const listarPedidos = (usuario, filters) => {
  const filtros = { ...filters };
  if (usuario.rol !== 'admin') {
    filtros.usuarioId = usuario.id;
  }
  return pedidoRepository.findAll(filtros);
};

const obtenerPedido = async (id, usuario) => {
  const pedido = await pedidoRepository.findById(id);
  if (!pedido) throw new AppError('Pedido no encontrado', 404);
  if (usuario.rol !== 'admin' && pedido.usuarioId !== usuario.id) {
    throw new AppError('No autorizado para ver este pedido', 403);
  }
  return pedido;
};

const crearPedido = async ({ usuarioId, menuId, cantidad }) => {
  const cantidadNumerica = Number(cantidad);
  if (!menuId || !Number.isInteger(cantidadNumerica) || cantidadNumerica <= 0) {
    throw new AppError('Menu y cantidad valida son obligatorios', 400);
  }

  return sequelize.transaction(async (transaction) => {
    const menu = await menuRepository.findById(menuId, { transaction });
    if (!menu || !menu.activo) {
      throw new AppError('Menu no disponible', 404);
    }

    const reservados = await pedidoRepository.sumCantidadReservada(menu.id, { transaction });
    if (Number(menu.cupoDiario) < reservados + cantidadNumerica) {
      throw new AppError('Cupo diario insuficiente para crear el pedido', 409);
    }

    const total = cantidadNumerica * Number(menu.precio);
    const pedido = await pedidoRepository.create(
      {
        usuarioId,
        menuId: menu.id,
        cantidad: cantidadNumerica,
        total,
        estado: 'pendiente',
        fecha: menu.fecha
      },
      { transaction }
    );

    await historialRepository.create(
      {
        pedidoId: pedido.id,
        usuarioId,
        accion: 'CREACION',
        detalle: `Pedido creado por ${cantidadNumerica} vianda(s). Total calculado: ${total.toFixed(2)}`,
        fechaCambio: new Date()
      },
      { transaction }
    );

    return pedidoRepository.findById(pedido.id, { transaction });
  });
};

const cambiarEstadoPedido = async ({ pedidoId, estado, usuarioId }) => {
  if (!estadosValidos.includes(estado)) {
    throw new AppError('Estado invalido', 400);
  }

  return sequelize.transaction(async (transaction) => {
    const pedido = await pedidoRepository.updateEstado(pedidoId, estado, { transaction });
    if (!pedido) throw new AppError('Pedido no encontrado', 404);

    await historialRepository.create(
      {
        pedidoId,
        usuarioId,
        accion: 'CAMBIO_ESTADO',
        detalle: `Estado actualizado a ${estado}`,
        fechaCambio: new Date()
      },
      { transaction }
    );

    return pedidoRepository.findById(pedidoId, { transaction });
  });
};

module.exports = {
  listarPedidos,
  obtenerPedido,
  crearPedido,
  cambiarEstadoPedido
};
