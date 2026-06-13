import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getResumen } from '../services/api.service';
import { SkeletonDetalle } from '../components/common/Skeleton';

const ResumenPage = () => {
  const [resumen, setResumen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getResumen()
      .then(res => {
        setResumen(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Error al cargar el resumen');
        setLoading(false);
      });
  }, []);

  if (loading) return <main className="app-shell"><SkeletonDetalle /></main>;
  if (error) return <main className="app-shell"><p className="error">{error}</p></main>;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>Resumen Administrativo</h1>
          <p>Métricas generales del sistema</p>
        </div>
        <Link to="/pedidos"><button className="secondary">Volver a Pedidos</button></Link>
      </header>

      <section className="md-stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="panel" style={{ padding: '16px', textAlign: 'center' }}>
          <h3>Importe Estimado</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#22c55e' }}>
            ${(resumen?.importeEstimadoConfirmados || 0).toFixed(2)}
          </p>
          <small>Solo pedidos confirmados</small>
        </div>
        {(resumen?.metricasPorEstado || []).map(m => (
          <div key={m.estado} className="panel" style={{ padding: '16px', textAlign: 'center' }}>
            <h3 style={{ textTransform: 'capitalize' }}>{m.estado}</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{m.totalPedidos}</p>
            <small>Total pedidos</small>
          </div>
        ))}
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <section className="panel">
          <h2>Cupos Restantes por Menú</h2>
          <table style={{ width: '100%', marginTop: '16px' }}>
            <thead>
              <tr>
                <th>Menú</th>
                <th>Fecha</th>
                <th>Cupo</th>
                <th>Restante</th>
              </tr>
            </thead>
            <tbody>
              {(resumen?.cuposPorMenu || []).map(c => (
                <tr key={c.menuId}>
                  <td>{c.nombre}</td>
                  <td>{c.fecha}</td>
                  <td>{c.cupoTotal}</td>
                  <td style={{ color: c.restantes <= 0 ? '#ef4444' : 'inherit', fontWeight: 'bold' }}>
                    {c.restantes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <h2>Pedidos Pendientes por Fecha</h2>
          <table style={{ width: '100%', marginTop: '16px' }}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Cantidad Pedidos</th>
              </tr>
            </thead>
            <tbody>
              {(resumen?.pendientesPorFecha || []).map(p => (
                <tr key={p.fecha}>
                  <td>{p.fecha}</td>
                  <td>{p.cantidad}</td>
                </tr>
              ))}
              {(resumen?.pendientesPorFecha || []).length === 0 && (
                <tr>
                  <td colSpan="2" style={{ textAlign: 'center', padding: '16px' }}>No hay pedidos pendientes</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
};

export default ResumenPage;
