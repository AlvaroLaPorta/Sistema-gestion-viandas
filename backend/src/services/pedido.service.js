const { sequelize, Pedido } = require('../models');
const menuRepository = require('../repositories/menu.repository');
const pedidoRepository = require('../repositories/pedido.repository');
const historialRepository = require('../repositories/historial.repository');
const AppError = require('../utils/AppError');

const estadosValidos = ['pendiente', 'confirmado', 'cancelado', 'entregado'];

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

const crearPedido = async ({ usuarioId, menuId, cantidad, puntoEntrega, turno, observaciones }) => {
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
        fecha: menu.fecha,  // La fecha del pedido es la fecha del menú
        puntoEntrega,
        turno,
        observaciones
      },
      { transaction }
    );

    await historialRepository.create(
      {
        pedidoId: pedido.id,
        usuarioId,
        accion: 'CREACION',
        detalle: `Pedido creado por ${cantidadNumerica} vianda(s) para ${menu.fecha}. Total: ${total.toFixed(2)}. Punto entrega: ${puntoEntrega || 'No especificado'}`,
        fechaCambio: new Date()
      },
      { transaction }
    );

    return pedidoRepository.findById(pedido.id, { transaction });
  });
};

const actualizarPedido = async (id, usuario, data) => {
  return sequelize.transaction(async (transaction) => {
    const pedido = await pedidoRepository.findById(id, { transaction });
    if (!pedido) throw new AppError('Pedido no encontrado', 404);

    // Permisos
    if (usuario.rol !== 'admin' && pedido.usuarioId !== usuario.id) {
      throw new AppError('No autorizado para editar este pedido', 403);
    }

    // No permitir modificar pedidos entregados
    if (pedido.estado === 'entregado') {
      throw new AppError('No se puede modificar un pedido que ya ha sido entregado', 400);
    }

    const updates = {};
    const cambios = [];

    if (data.puntoEntrega !== undefined) {
      updates.puntoEntrega = data.puntoEntrega;
      cambios.push(`Punto entrega: ${data.puntoEntrega}`);
    }
    if (data.turno !== undefined) {
      updates.turno = data.turno;
      cambios.push(`Turno: ${data.turno}`);
    }
    if (data.observaciones !== undefined) {
      updates.observaciones = data.observaciones;
      cambios.push('Observaciones actualizadas');
    }

    if (data.cantidad !== undefined && data.cantidad !== pedido.cantidad) {
      const nuevaCantidad = Number(data.cantidad);
      if (nuevaCantidad <= 0) throw new AppError('Cantidad inválida', 400);

      const incremento = nuevaCantidad - pedido.cantidad;
      if (incremento > 0) {
        const menu = await menuRepository.findById(pedido.menuId, { transaction });
        const reservados = await pedidoRepository.sumCantidadReservada(pedido.menuId, { transaction });
        
        // Sumamos solo el incremento al total ya reservado (que ya incluye la cantidad vieja del pedido)
        if (Number(menu.cupoDiario) < reservados + incremento) {
          throw new AppError('Cupo diario insuficiente para aumentar la cantidad', 409);
        }
      }

      updates.cantidad = nuevaCantidad;
      // Recalcular total
      const menu = await menuRepository.findById(pedido.menuId, { transaction });
      updates.total = nuevaCantidad * Number(menu.precio);
      cambios.push(`Cantidad: ${pedido.cantidad} -> ${nuevaCantidad}`);
    }

    if (cambios.length === 0) return pedido;

    await pedido.update(updates, { transaction });

    await historialRepository.create(
      {
        pedidoId: id,
        usuarioId: usuario.id,
        accion: 'EDICION',
        detalle: `Campos editados: ${cambios.join(', ')}`,
        fechaCambio: new Date()
      },
      { transaction }
    );

    return pedidoRepository.findById(id, { transaction });
  });
};

const cambiarEstadoPedido = async ({ pedidoId, estado, usuario }) => {
  if (!estadosValidos.includes(estado)) {
    throw new AppError('Estado invalido', 400);
  }

  return sequelize.transaction(async (transaction) => {
    const pedido = await pedidoRepository.findById(pedidoId, { transaction });
    if (!pedido) throw new AppError('Pedido no encontrado', 404);

    // Permisos de rol
    if (usuario.rol !== 'admin') {
      // Un usuario regular solo puede CANCELAR su propio pedido
      if (pedido.usuarioId !== usuario.id) {
        throw new AppError('No tiene permisos para modificar este pedido', 403);
      }
      if (estado !== 'cancelado') {
        throw new AppError('Solo el administrador puede confirmar o marcar como entregado los pedidos', 403);
      }
    }

    // No permitir modificar pedidos entregados
    if (pedido.estado === 'entregado') {
      throw new AppError('No se puede modificar un pedido que ya ha sido entregado', 400);
    }

    // Validar transiciones permitidas
    // Flujo: pendiente -> confirmado; pendiente o confirmado -> cancelado; confirmado -> entregado
    const estadoActual = pedido.estado;
    const transicionValida = (
      (estadoActual === 'pendiente' && (estado === 'confirmado' || estado === 'cancelado')) ||
      (estadoActual === 'confirmado' && (estado === 'entregado' || estado === 'cancelado')) ||
      (estadoActual === 'cancelado' && (estado === 'pendiente' || estado === 'confirmado')) // Permitir reactivación (con validación de cupo)
    );

    if (!transicionValida && estadoActual !== estado) {
      throw new AppError(`Transición de estado no permitida: de "${estadoActual}" a "${estado}"`, 400);
    }

    // Si se intenta pasar a un estado que reserva cupo (pendiente/confirmado) desde uno que no (cancelado)
    if (['pendiente', 'confirmado'].includes(estado) && pedido.estado === 'cancelado') {
      const menu = await menuRepository.findById(pedido.menuId, { transaction });
      const reservados = await pedidoRepository.sumCantidadReservada(pedido.menuId, { transaction });
      
      if (Number(menu.cupoDiario) < reservados + pedido.cantidad) {
        throw new AppError('Cupo diario insuficiente para reactivar el pedido', 409);
      }
    }

    await pedido.update({ estado }, { transaction });

    await historialRepository.create(
      {
        pedidoId,
        usuarioId: usuario.id,
        accion: 'CAMBIO_ESTADO',
        detalle: `Estado actualizado a ${estado}`,
        fechaCambio: new Date()
      },
      { transaction }
    );

    return pedidoRepository.findById(pedidoId, { transaction });
  });
};

const obtenerResumen = async () => {
  const hoy = new Date().toISOString().slice(0, 10);
  
  // 1. Cupos restantes por menú (para menús futuros o de hoy)
  const menus = await menuRepository.findAll({ activo: true });
  const resumenCupos = await Promise.all(menus.map(async (menu) => {
    const reservados = await pedidoRepository.sumCantidadReservada(menu.id);
    return {
      menuId: menu.id,
      nombre: menu.nombre,
      fecha: menu.fecha,
      cupoTotal: menu.cupoDiario,
      reservados,
      restantes: menu.cupoDiario - reservados
    };
  }));

  // 2. Pedidos pendientes por fecha
  const pedidosPendientes = await Pedido.findAll({
    where: { estado: 'pendiente' },
    attributes: ['fecha', [sequelize.fn('count', sequelize.col('id')), 'cantidad']],
    group: ['fecha'],
    order: [['fecha', 'ASC']]
  });

  // 3. Pedidos por estado e importe estimado (solo confirmados)
  const estados = await Pedido.findAll({
    attributes: [
      'estado',
      [sequelize.fn('count', sequelize.col('id')), 'totalPedidos'],
      [sequelize.fn('sum', sequelize.col('total')), 'montoTotal']
    ],
    group: ['estado']
  });

  const importeConfirmados = estados.find(e => e.estado === 'confirmado')?.get('montoTotal') || 0;

  return {
    cuposPorMenu: resumenCupos,
    pendientesPorFecha: pedidosPendientes,
    metricasPorEstado: estados,
    importeEstimadoConfirmados: Number(importeConfirmados)
  };
};

module.exports = {
  listarPedidos,
  obtenerPedido,
  crearPedido,
  actualizarPedido,
  cambiarEstadoPedido,
  obtenerResumen
};
