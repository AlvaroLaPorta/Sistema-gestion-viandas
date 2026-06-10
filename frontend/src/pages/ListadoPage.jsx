import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { createPedido, getMenus, getPedidos } from '../services/api.service';

const ListadoPage = () => {
  const { usuario, rol, logout } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [menus, setMenus] = useState([]);
  const [filters, setFilters] = useState({ estado: '', fecha: '' });
  const [nuevoPedido, setNuevoPedido] = useState({ menuId: '', cantidad: 1 });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const params = useMemo(
    () => Object.fromEntries(Object.entries(filters).filter(([, value]) => value)),
    [filters]
  );

  const cargarDatos = async () => {
    setLoading(true);
    const [pedidosResponse, menusResponse] = await Promise.all([getPedidos(params), getMenus({ activo: true })]);
    setPedidos(pedidosResponse.data);
    setMenus(menusResponse.data);
    setLoading(false);
  };

  useEffect(() => {
    cargarDatos().catch((err) => {
      setMessage(err.response?.data?.message || 'No se pudieron cargar los datos');
      setLoading(false);
    });
  }, [params]);

  const handleCrearPedido = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await createPedido({ menuId: Number(nuevoPedido.menuId), cantidad: Number(nuevoPedido.cantidad) });
      setNuevoPedido({ menuId: '', cantidad: 1 });
      setMessage('Pedido creado correctamente');
      await cargarDatos();
    } catch (err) {
      setMessage(err.response?.data?.message || 'No se pudo crear el pedido');
    }
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>Pedidos de viandas</h1>
          <p>{usuario?.nombre} - {rol}</p>
        </div>
        <button className="secondary" onClick={logout}>Salir</button>
      </header>

      <section className="toolbar">
        <label>
          Estado
          <select value={filters.estado} onChange={(e) => setFilters({ ...filters, estado: e.target.value })}>
            <option value="">Todos</option>
            <option value="pendiente">Pendiente</option>
            <option value="confirmado">Confirmado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </label>
        <label>
          Fecha
          <input type="date" value={filters.fecha} onChange={(e) => setFilters({ ...filters, fecha: e.target.value })} />
        </label>
      </section>

      {rol === 'usuario' && (
        <section className="panel">
          <h2>Nuevo pedido</h2>
          <form className="inline-form" onSubmit={handleCrearPedido}>
            <select value={nuevoPedido.menuId} onChange={(e) => setNuevoPedido({ ...nuevoPedido, menuId: e.target.value })} required>
              <option value="">Seleccionar menu</option>
              {menus.map((menu) => (
                <option key={menu.id} value={menu.id}>
                  {menu.nombre} - ${Number(menu.precio).toFixed(2)}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={nuevoPedido.cantidad}
              onChange={(e) => setNuevoPedido({ ...nuevoPedido, cantidad: e.target.value })}
              required
            />
            <button type="submit">Crear</button>
          </form>
        </section>
      )}

      {rol === 'admin' && (
        <section className="panel compact">
          <h2>Vista administrador</h2>
          <p>Se muestran pedidos de todos los usuarios. Los usuarios comunes solo reciben sus propios pedidos desde la API.</p>
        </section>
      )}

      {message && <p className="notice">{message}</p>}

      <section className="table-panel">
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Menu</th>
                <th>Usuario</th>
                <th>Cantidad</th>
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
                  <td>{pedido.Menu?.nombre}</td>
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
        )}
      </section>
    </main>
  );
};

export default ListadoPage;
