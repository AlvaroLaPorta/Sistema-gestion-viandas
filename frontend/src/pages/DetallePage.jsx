import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';

const pedidos = [
  { id: 1, cliente: 'Ana Torres', menu: 'Vegetariano', estado: 'Confirmado', total: '$1500' },
  { id: 2, cliente: 'Luis Pérez', menu: 'Ejecutivo', estado: 'Pendiente', total: '$1700' },
  { id: 3, cliente: 'Marta Díaz', menu: 'Sin TACC', estado: 'Confirmado', total: '$1800' },
];

export default function DetallePage() {
  const { pedidoId } = useParams();

  const pedido = useMemo(() => pedidos.find((item) => String(item.id) === String(pedidoId)) || pedidos[0], [pedidoId]);

  return (
    <section className="surface-card">
      <p className="eyebrow">Detalle</p>
      <h2>Pedido #{pedido.id}</h2>

      <div className="section-grid">
        <article className="surface-card">
          <p className="muted">Cliente</p>
          <h3>{pedido.cliente}</h3>
        </article>
        <article className="surface-card">
          <p className="muted">Menú</p>
          <h3>{pedido.menu}</h3>
        </article>
        <article className="surface-card">
          <p className="muted">Estado</p>
          <h3>{pedido.estado}</h3>
        </article>
        <article className="surface-card">
          <p className="muted">Total</p>
          <h3>{pedido.total}</h3>
        </article>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link className="button secondary" to="/pedidos">
          Volver al listado
        </Link>
      </div>
    </section>
  );
}