import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { getPedido, updatePedidoEstado } from '../services/api.service';
import { SkeletonDetalle, SkeletonHistorial } from '../components/common/Skeleton';

/* ─── Ícono de cada evento del historial ─── */
const accionIcono = (accion) => {
  if (accion === 'CREACION') return '🆕';
  if (accion === 'CAMBIO_ESTADO') return '🔄';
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
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const cargarPedido = async () => {
    setLoading(true);
    const { data } = await getPedido(id);
    setPedido(data);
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

  if (error) {
    return (
      <main className="app-shell">
        <Link to="/pedidos">← Volver</Link>
        <p className="error" style={{ marginTop: '16px' }}>{error}</p>
      </main>
    );
  }

  const historiales = pedido?.Historials || pedido?.Historiales || [];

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
            <h1>Pedido #{pedido.id}</h1>
            <dl>
              <dt>Menú</dt>
              <dd>{pedido.Menu?.nombre}</dd>
              <dt>Descripción</dt>
              <dd>{pedido.Menu?.descripcion || <em>—</em>}</dd>
              <dt>Usuario</dt>
              <dd>{pedido.Usuario?.nombre} ({pedido.Usuario?.email})</dd>
              <dt>Cantidad</dt>
              <dd>{pedido.cantidad}</dd>
              <dt>Total</dt>
              <dd>${Number(pedido.total).toFixed(2)}</dd>
              <dt>Estado</dt>
              <dd><span className={`badge ${pedido.estado}`}>{pedido.estado}</span></dd>
              <dt>Fecha</dt>
              <dd>{pedido.fecha}</dd>
            </dl>

            {rol === 'admin' && (
              <div className="actions" style={{ marginTop: '18px' }}>
                <button
                  className={cambiando ? 'btn-estado-changing' : ''}
                  onClick={() => cambiarEstado('pendiente')}
                  disabled={cambiando}
                >
                  {cambiando ? <span className="btn-spinner">Aplicando</span> : 'Pendiente'}
                </button>
                <button
                  className={cambiando ? 'btn-estado-changing' : ''}
                  onClick={() => cambiarEstado('confirmado')}
                  disabled={cambiando}
                >
                  {cambiando ? <span className="btn-spinner">Aplicando</span> : 'Confirmar'}
                </button>
                <button
                  className={`danger${cambiando ? ' btn-estado-changing' : ''}`}
                  onClick={() => cambiarEstado('cancelado')}
                  disabled={cambiando}
                >
                  {cambiando ? <span className="btn-spinner">Aplicando</span> : 'Cancelar'}
                </button>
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


