export default function TablaPedidos({ pedidos = [] }) {
  return (
    <div className="surface-card">
      <p className="eyebrow">Registro</p>
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Menú</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.cliente}</td>
              <td>{pedido.menu}</td>
              <td>{pedido.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}