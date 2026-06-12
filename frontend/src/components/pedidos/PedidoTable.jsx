import { Link } from 'react-router-dom';

export default function PedidoTable({ pedidos = [] }) {
  return (
    <section className="surface-card">
      <p className="eyebrow">Pedidos</p>
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Menú</th>
            <th>Estado</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.cliente}</td>
              <td>{pedido.menu}</td>
              <td>{pedido.estado}</td>
              <td>
                <Link to={`/pedidos/${pedido.id}`}>Ver</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}