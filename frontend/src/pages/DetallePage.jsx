import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { getPedido, updatePedidoEstado, updatePedido } from '../services/api.service';
import { SkeletonDetalle, SkeletonHistorial } from '../components/common/Skeleton';

/* ─── Ícono de cada evento del historial ─── */
const accionIcono = (accion) => {
  if (accion === 'CREACION') return '🆕';
  if (accion === 'CAMBIO_ESTADO') return '🔄';
  if (accion === 'EDICION') return '📝';
  if (accion === 'SEED') return '🌱';
  return '📋';
};

/* ─── Formatea fecha legible ─── */
const formatFecha = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('es-AR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};

const DetallePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rol } = useAuth();
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cambiando, setCambiando] = useState(false);
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({ cantidad: 0, puntoEntrega: '', turno: '', observaciones: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const cargarPedido = async () => {
    setLoading(true);
    const { data } = await getPedido(id);
    setPedido(data);
    setFormData({
      cantidad: data.cantidad,
      puntoEntrega: data.puntoEntrega || '',
      turno: data.turno || '',
      observaciones: data.observaciones || ''
    });
    setLoading(false);
  };

  useEffect(() => {
    cargarPedido().catch((err) => {
      setError(err.response?.data?.message || 'No se pudo cargar el pedido');
      setLoading(false);
    });
  }, [id]);

  const cambiarEstado = async (estado) => {
    setError('');
    setCambiando(true);
    try {
      await updatePedidoEstado(id, estado);
      setToast('Estado actualizado correctamente');
      setTimeout(() => navigate('/pedidos'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo cambiar el estado');
    } finally {
      setCambiando(false);
    }
  };

  const handleGuardarCambios = async (e) => {
    e.preventDefault();
    setError('');
    setCambiando(true);
    try {
      await updatePedido(id, formData);
      setToast('Pedido actualizado correctamente');
      setEditando(false);
      await cargarPedido();
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo actualizar el pedido');
    } finally {
      setCambiando(false);
    }
  };

  if (error && !pedido) {
    return (
      <main className="app-shell">
        <Link to="/pedidos">← Volver</Link>
        <p className="error" style={{ marginTop: '16px' }}>{error}</p>
      </main>
    );
  }

  const historiales = pedido?.Historials || pedido?.Historiales || [];
  const PUNTOS_ENTREGA = ['Recepción PB', 'Comedor 1er Piso', 'Anexo B'];
  const TURNOS = ['mañana', 'tarde', 'noche'];

  return (
    <>  
      <main className="app-shell">
        <Link to="/pedidos">← Volver a pedidos</Link>

      {/* ── Tarjeta de detalle ── */}
      <section className="detail" style={{ marginTop: '16px' }}>
        {loading ? (
          <SkeletonDetalle />
        ) : (
          <div className="content-loaded">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1>Pedido #{pedido.id}</h1>
              {pedido.estado !== 'entregado' && !editando && (
                <button className="secondary" onClick={() => setEditando(true)}>✏️ Editar</button>
              )}
            </div>
            
            {editando ? (
              <form onSubmit={handleGuardarCambios} style={{ marginTop: '1rem' }}>
                <dl>
                  <dt>Cantidad</dt>
                  <dd>
                    <input 
                      type="number" 
                      value={formData.cantidad} 
                      onChange={e => setFormData({...formData, cantidad: e.target.value})}
                      min="1"
                      required
                    />
                  </dd>
                  <dt>Punto de Entrega</dt>
                  <dd>
                    <select 
                      value={formData.puntoEntrega} 
                      onChange={e => setFormData({...formData, puntoEntrega: e.target.value})}
                      required
                    >
                      <option value="">Seleccionar...</option>
                      {PUNTOS_ENTREGA.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </dd>
                  <dt>Turno</dt>
                  <dd>
                    <select 
                      value={formData.turno} 
                      onChange={e => setFormData({...formData, turno: e.target.value})}
                      required
                    >
                      <option value="">Seleccionar...</option>
                      {TURNOS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </dd>
                  <dt>Observaciones</dt>
                  <dd>
                    <textarea 
                      value={formData.observaciones} 
                      onChange={e => setFormData({...formData, observaciones: e.target.value})}
                      rows="3"
                      style={{ width: '100%', padding: '8px' }}
                    />
                  </dd>
                </dl>
                {error && <p className="error">{error}</p>}
                <div className="actions" style={{ marginTop: '1rem' }}>
                  <button type="submit" disabled={cambiando}>
                    {cambiando ? 'Guardando...' : 'Guardar Cambios'}
                  </button>
                  <button type="button" className="secondary" onClick={() => setEditando(false)}>
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <dl>
                <dt>Menú</dt>
                <dd>{pedido.Menu?.nombre}</dd>
                <dt>Descripción</dt>
                <dd>{pedido.Menu?.descripcion || <em>—</em>}</dd>
                <dt>Usuario</dt>
                <dd>{pedido.Usuario?.nombre} ({pedido.Usuario?.email})</dd>
                <dt>Cantidad</dt>
                <dd>{pedido.cantidad}</dd>
                <dt>Punto de Entrega</dt>
                <dd>{pedido.puntoEntrega || <em>No especificado</em>}</dd>
                <dt>Turno</dt>
                <dd>{pedido.turno || <em>No especificado</em>}</dd>
                <dt>Observaciones</dt>
                <dd>{pedido.observaciones || <em>—</em>}</dd>
                <dt>Total</dt>
                <dd>${Number(pedido.total).toFixed(2)}</dd>
                <dt>Estado</dt>
                <dd><span className={`badge ${pedido.estado}`}>{pedido.estado}</span></dd>
                <dt>Fecha</dt>
                <dd>{pedido.fecha}</dd>
              </dl>
            )}

            {/* ── Acciones según rol ── */}
            {!editando && (
              <div className="actions" style={{ marginTop: '18px' }}>
                {rol === 'admin' ? (
                  <>
                    {pedido.estado === 'pendiente' && (
                      <button className={cambiando ? 'btn-estado-changing' : ''} onClick={() => cambiarEstado('confirmado')} disabled={cambiando}>
                        {cambiando ? <span className="btn-spinner">Aplicando</span> : '✅ Confirmar'}
                      </button>
                    )}
                    {pedido.estado === 'confirmado' && (
                      <button className={cambiando ? 'btn-estado-changing' : ''} onClick={() => cambiarEstado('entregado')} disabled={cambiando}>
                        {cambiando ? <span className="btn-spinner">Aplicando</span> : '📦 Entregado'}
                      </button>
                    )}
                    {pedido.estado === 'cancelado' && (
                      <button className={cambiando ? 'btn-estado-changing' : ''} onClick={() => cambiarEstado('pendiente')} disabled={cambiando}>
                        {cambiando ? <span className="btn-spinner">Aplicando</span> : '🔄 Reactivar'}
                      </button>
                    )}
                    {pedido.estado !== 'entregado' && pedido.estado !== 'cancelado' && (
                      <button className={`danger${cambiando ? ' btn-estado-changing' : ''}`} onClick={() => cambiarEstado('cancelado')} disabled={cambiando}>
                        {cambiando ? <span className="btn-spinner">Aplicando</span> : '🚫 Cancelar'}
                      </button>
                    )}
                  </>
                ) : (
                  /* Rol Usuario */
                  (pedido.estado === 'pendiente' || pedido.estado === 'confirmado') && (
                    <button className={`danger${cambiando ? ' btn-estado-changing' : ''}`} onClick={() => cambiarEstado('cancelado')} disabled={cambiando}>
                      {cambiando ? <span className="btn-spinner">Aplicando</span> : '🚫 Cancelar Mi Pedido'}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* ── Historial de auditoría ── */}
      <section className="historial-section">
        {loading ? (
          <SkeletonHistorial items={3} />
        ) : (
          <div className="content-loaded">
            <h2 className="historial-title">
              <span className="historial-title__icon">🕓</span>
              Historial de cambios
              {historiales.length > 0 && (
                <span className="historial-count">{historiales.length}</span>
              )}
            </h2>

            {historiales.length === 0 ? (
              <p className="historial-empty">No hay registros de cambios para este pedido.</p>
            ) : (
              <ol className="historial-timeline">
                {historiales.map((h, i) => (
                  <li key={h.id ?? i} className="historial-item">
                    <span className="historial-item__dot" aria-hidden="true" />
                    <div className="historial-item__body">
                      <div className="historial-item__header">
                        <span className="historial-item__icon">{accionIcono(h.accion)}</span>
                        <strong className="historial-item__accion">{h.accion}</strong>
                        <span className="historial-item__fecha">{formatFecha(h.fechaCambio || h.createdAt)}</span>
                      </div>
                      <p className="historial-item__detalle">{h.detalle}</p>
                      {h.Usuario && (
                        <p className="historial-item__actor">
                          👤 {h.Usuario.nombre}
                          <span className="historial-item__email"> — {h.Usuario.email}</span>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </section>
    </main>

    {/* ── Toast ── */}
    {toast && (
      <div style={{
        position: 'fixed', bottom: '28px', right: '28px',
        background: '#166534', color: '#fff',
        padding: '14px 20px', borderRadius: '10px',
        fontWeight: 600, fontSize: '14px',
        boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
        borderLeft: '4px solid #4ade80',
        animation: 'md-toast-in 0.25s ease',
        zIndex: 2000,
      }}>
        ✅ {toast}
      </div>
    )}
  </>
  );
};

export default DetallePage;


