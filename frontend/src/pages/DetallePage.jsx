import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { getPedido, updatePedidoEstado } from '../services/api.service';

const DetallePage = () => {
  const { id } = useParams();
  const { rol } = useAuth();
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState('');

  const cargarPedido = async () => {
    const { data } = await getPedido(id);
    setPedido(data);
  };

  useEffect(() => {
    cargarPedido().catch((err) => setError(err.response?.data?.message || 'No se pudo cargar el pedido'));
  }, [id]);

  const cambiarEstado = async (estado) => {
    setError('');
    try {
      const { data } = await updatePedidoEstado(id, estado);
      setPedido(data);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo cambiar el estado');
    }
  };

  if (error) {
    return (
      <main className="app-shell">
        <Link to="/pedidos">Volver</Link>
        <p className="error">{error}</p>
      </main>
    );
  }

  if (!pedido) return <main className="app-shell"><p>Cargando...</p></main>;

  return (
    <main className="app-shell">
      <Link to="/pedidos">Volver</Link>
      <section className="detail">
        <h1>Pedido #{pedido.id}</h1>
        <dl>
          <dt>Menu</dt>
          <dd>{pedido.Menu?.nombre}</dd>
          <dt>Descripcion</dt>
          <dd>{pedido.Menu?.descripcion}</dd>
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
          <div className="actions">
            <button onClick={() => cambiarEstado('pendiente')}>Pendiente</button>
            <button onClick={() => cambiarEstado('confirmado')}>Confirmar</button>
            <button className="danger" onClick={() => cambiarEstado('cancelado')}>Cancelar</button>
          </div>
        )}
      </section>
    </main>
  );
};

export default DetallePage;
