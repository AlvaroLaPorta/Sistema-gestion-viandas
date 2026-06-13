const { Pedido, Menu, Historial } = require('../models');

/**
 * Configura hooks de Sequelize para registrar historial automáticamente.
 * Llamar UNA sola vez al iniciar la aplicación.
 */
const setupHistorialHooks = () => {
  // ── Hook: Cambio de estado en Pedido ──────────────────────────
  Pedido.afterUpdate(async (pedido, options) => {
    try {
      const changed = pedido.changed();
      if (!changed || !changed.includes('estado')) return;

      const estadoAnterior = pedido.previous('estado');
      await Historial.create(
        {
          pedidoId: pedido.id,
          usuarioId: options.usuarioId || null,
          accion: 'CAMBIO_ESTADO',
          detalle: `Estado cambiado de "${estadoAnterior}" a "${pedido.estado}"`,
          fechaCambio: new Date(),
        },
        { transaction: options.transaction }
      );
    } catch (err) {
      console.error('[historialAuto] Error en hook Pedido.afterUpdate:', err.message);
    }
  });

  // ── Hook: Cancelación/destrucción de Pedido ───────────────────
  Pedido.beforeDestroy(async (pedido, options) => {
    try {
      await Historial.create(
        {
          pedidoId: pedido.id,
          usuarioId: options.usuarioId || null,
          accion: 'CANCELACION',
          detalle: `Pedido eliminado. Razón: ${options.razon || 'No especificada'}`,
          fechaCambio: new Date(),
        },
        { transaction: options.transaction }
      );
    } catch (err) {
      console.error('[historialAuto] Error en hook Pedido.beforeDestroy:', err.message);
    }
  });

  // ── Hook: Cambios relevantes en Menú ─────────────────────────
  Menu.afterUpdate(async (menu, options) => {
    // Solo registrar si el servicio lo pide explícitamente
    if (!options.registrarCambio) return;
    try {
      const cambios = [];
      if (menu.changed('activo')) {
        cambios.push(`Menú ${menu.activo ? 'activado' : 'desactivado'}`);
      }
      if (menu.changed('cupoDiario')) {
        cambios.push(`Cupo modificado de ${menu.previous('cupoDiario')} a ${menu.cupoDiario}`);
      }
      if (menu.changed('precio')) {
        cambios.push(`Precio modificado de ${menu.previous('precio')} a ${menu.precio}`);
      }

      if (cambios.length > 0) {
        await Historial.create(
          {
            pedidoId: null,
            usuarioId: options.usuarioId || null,
            accion: 'CAMBIO_MENU',
            detalle: `Menú "${menu.nombre}": ${cambios.join(', ')}`,
            fechaCambio: new Date(),
          },
          { transaction: options.transaction }
        );
      }
    } catch (err) {
      console.error('[historialAuto] Error en hook Menu.afterUpdate:', err.message);
    }
  });

  console.log('[historialAuto] Hooks de auditoría registrados.');
};

module.exports = { setupHistorialHooks };
