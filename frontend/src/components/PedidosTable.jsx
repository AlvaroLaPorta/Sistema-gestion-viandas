import React from 'react';
import { Link } from 'react-router-dom';
import { SkeletonTabla } from './common/Skeleton';

const PedidosTable = ({ loading, pedidos }) => {
  if (loading) return <SkeletonTabla filas={7} cols={8} />;

  if (pedidos.length === 0) {
    return (
      <p style={{ padding: '24px', color: '#627d98', textAlign: 'center' }}>
        No se encontraron pedidos con los filtros seleccionados.
      </p>
    );
  }

  return (
    <table className="content-loaded">
      <thead>
        <tr>
          <th>ID</th>
          <th>Menú (Tipo)</th>
          <th>Usuario</th>
          <th>Cant.</th>
          <th>Total</th>
          <th>Estado</th>
          <th>Fecha</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {pedidos.map((pedido) => (
          <tr key={pedido.id}>
            <td>{pedido.id}</td>
            <td>{pedido.Menu?.nombre} <small>({pedido.Menu?.tipo})</small></td>
            <td>{pedido.Usuario?.nombre}</td>
            <td>{pedido.cantidad}</td>
            <td>${Number(pedido.total).toFixed(2)}</td>
            <td><span className={`badge ${pedido.estado}`}>{pedido.estado}</span></td>
            <td>{pedido.fecha}</td>
            <td><Link to={`/pedidos/${pedido.id}`}>Ver</Link></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PedidosTable;
