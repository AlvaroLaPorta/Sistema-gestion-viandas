import React from 'react';
import { SkeletonNuevoPedido } from './common/Skeleton';

const PedidoForm = ({ 
  loading, 
  handleSubmit, 
  handleCrearPedido, 
  register, 
  errors, 
  menusFiltrados, 
  watchFecha, 
  PUNTOS_ENTREGA, 
  TURNOS 
}) => {
  if (loading) return <SkeletonNuevoPedido />;

  return (
    <section className="panel">
      <div className="content-loaded">
        <h2>Nuevo pedido</h2>
        <form className="inline-form" onSubmit={handleSubmit(handleCrearPedido)}>
          <label>
            <span>Fecha</span>
            <input
              type="date"
              {...register('fecha', { required: 'Fecha requerida' })}
            />
            {errors.fecha && <span className="error-text">{errors.fecha.message}</span>}
          </label>
          <label>
            <span>Menú</span>
            <select {...register('menuId', { required: 'Debe seleccionar un menú' })}>
              <option value="">Seleccionar menú</option>
              {menusFiltrados.map((menu) => (
                <option key={menu.id} value={menu.id}>
                  {menu.nombre} ({menu.tipo}) — ${Number(menu.precio).toFixed(2)}
                </option>
              ))}
            </select>
            {errors.menuId && <span className="error-text">{errors.menuId.message}</span>}
            {menusFiltrados.length === 0 && watchFecha && (
              <span className="error-text" style={{ display: 'block' }}>No hay menús para esta fecha</span>
            )}
          </label>
          <label>
            <span>Cant.</span>
            <input
              type="number"
              style={{ width: '80px' }}
              placeholder="Cant."
              {...register('cantidad', {
                required: 'La cantidad es requerida',
                min: { value: 1, message: 'La cantidad debe ser mayor a 0' },
                valueAsNumber: true
              })}
            />
            {errors.cantidad && <span className="error-text">{errors.cantidad.message}</span>}
          </label>
          <label>
            <span>Entrega</span>
            <select {...register('puntoEntrega', { required: 'Punto de entrega requerido' })}>
              <option value="">Punto de entrega</option>
              {PUNTOS_ENTREGA.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            {errors.puntoEntrega && <span className="error-text">{errors.puntoEntrega.message}</span>}
          </label>
          <label>
            <span>Turno</span>
            <select {...register('turno', { required: 'Turno requerido' })}>
              <option value="">Turno</option>
              {TURNOS.map(t => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
            {errors.turno && <span className="error-text">{errors.turno.message}</span>}
          </label>
          <label>
            <span>Notas</span>
            <input
              type="text"
              placeholder="Observaciones (opcional)"
              style={{ width: '180px' }}
              {...register('observaciones')}
            />
          </label>
          <div style={{ alignSelf: 'flex-end', paddingBottom: '4px' }}>
            <button type="submit" disabled={Object.keys(errors).length > 0 || menusFiltrados.length === 0}>Crear</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PedidoForm;
