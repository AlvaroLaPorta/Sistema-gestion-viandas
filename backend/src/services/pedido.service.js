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

    // ── Validación de fecha ──────────────────────────────────────
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaMenu = new Date(menu.fecha + 'T00:00:00');
    fechaMenu.setHours(0, 0, 0, 0);

    if (fechaMenu < hoy) {
      throw new AppError('No se pueden crear pedidos para menús con fecha pasada', 400);
    }

    // Hora límite: 12:00 del día anterior al menú
    const fechaLimite = new Date(fechaMenu);
    fechaLimite.setDate(fechaLimite.getDate() - 1);
    fechaLimite.setHours(12, 0, 0, 0);

    if (new Date() > fechaLimite) {
      throw new AppError('El plazo para pedir este menú ha vencido (límite: 12:00 del día anterior)', 400);
    }
    // ─────────────────────────────────────────────────────────────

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
        fecha: menu.fecha  // La fecha del pedido es la fecha del menú
      },
      { transaction }
    );

    await historialRepository.create(
      {
        pedidoId: pedido.id,
        usuarioId,
        accion: 'CREACION',
        detalle: `Pedido creado por ${cantidadNumerica} vianda(s) para ${menu.fecha}. Total: ${total.toFixed(2)}`,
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
