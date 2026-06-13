import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../components/auth/AuthContext';
import { createPedido, getMenus, getPedidos, getUsuarios } from '../services/api.service';
import { SkeletonTabla, SkeletonNuevoPedido } from '../components/common/Skeleton';

const FILTERS_INIT = { estado: '', fecha: '', usuarioId: '', menuId: '' };

const ListadoPage = () => {
  const { usuario, rol, logout } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [menus, setMenus] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [filters, setFilters] = useState(FILTERS_INIT);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { register: registerPedido, handleSubmit: handleSubmitPedido, formState: { errors: errorsPedido }, reset: resetPedido } = useForm({
    defaultValues: { menuId: '', cantidad: 1 }
  });

  const params = useMemo(
    () => Object.fromEntries(Object.entries(filters).filter(([, v]) => v)),
    [filters]
  );

  const hayFiltrosActivos = Object.values(filters).some(Boolean);

  const cargarDatos = async () => {
    setLoading(true);
    const requests = [getPedidos(params), getMenus()];
    if (rol === 'admin') requests.push(getUsuarios());

    const [pedidosRes, menusRes, usuariosRes] = await Promise.all(requests);
    const pedidosData = pedidosRes.data;
    setPedidos(Array.isArray(pedidosData) ? pedidosData : (pedidosData.data ?? []));
    const menusData = menusRes.data;
    setMenus(Array.isArray(menusData) ? menusData : (menusData.data ?? []));
    if (usuariosRes) setUsuarios(usuariosRes.data);
    setLoading(false);
  };

  useEffect(() => {
    cargarDatos().catch((err) => {
      setMessage(err.response?.data?.message || 'No se pudieron cargar los datos');
      setLoading(false);
    });
  }, [params]);

  const handleCrearPedido = async (data) => {
    setMessage('');
    try {
      await createPedido({ 
        menuId: Number(data.menuId), 
        cantidad: Number(data.cantidad),
        puntoEntrega: data.puntoEntrega,
        turno: data.turno,
        observaciones: data.observaciones
      });
      resetPedido();
      setMessage('Pedido creado correctamente');
      await cargarDatos();
    } catch (err) {
      setMessage(err.response?.data?.message || 'No se pudo crear el pedido');
    }
  };

  const limpiarFiltros = () => setFilters(FILTERS_INIT);
  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const menusActivos = menus.filter((m) => m.activo);

  const PUNTOS_ENTREGA = ['Recepción PB', 'Comedor 1er Piso', 'Anexo B'];
  const TURNOS = ['mañana', 'tarde', 'noche'];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>Pedidos de viandas</h1>
          <p>{usuario?.nombre} — {rol}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Link to="/configuracion" title="Configuración" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <span>Configuración</span>
          </Link>
          {rol === 'admin' && (
            <Link to="/admin/menus">
              <button>🍱 Gestionar Menús</button>
            </Link>
          )}
          <button className="secondary" onClick={logout}>Salir</button>
        </div>
      </header>

      <section className="toolbar filters-bar">
        <label>
          Estado
          <select id="filtro-estado" value={filters.estado} onChange={(e) => setFilter('estado', e.target.value)}>
            <option value="">Todos</option>
            <option value="pendiente">Pendiente</option>
            <option value="confirmado">Confirmado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </label>

        <label>
          Fecha
          <input
            id="filtro-fecha"
            type="date"
            value={filters.fecha}
            onChange={(e) => setFilter('fecha', e.target.value)}
          />
        </label>

        {rol === 'admin' && (
          <>
            <label className="filter-advanced">
              <span className="filter-advanced__badge">Admin</span>
              Usuario
              <select
                id="filtro-usuario"
                value={filters.usuarioId}
                onChange={(e) => setFilter('usuarioId', e.target.value)}
              >
                <option value="">Todos los usuarios</option>
                {usuarios.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nombre} ({u.rol})
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-advanced">
              <span className="filter-advanced__badge">Admin</span>
              Menú
              <select
                id="filtro-menu"
                value={filters.menuId}
                onChange={(e) => setFilter('menuId', e.target.value)}
              >
                <option value="">Todos los menús</option>
                {menus.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre} {!m.activo ? '(inactivo)' : ''}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}

        {hayFiltrosActivos && (
          <button
            id="btn-limpiar-filtros"
            className="secondary btn-limpiar"
            onClick={limpiarFiltros}
            title="Quitar todos los filtros"
          >
            ✕ Limpiar
          </button>
        )}
      </section>

      {rol === 'usuario' && (
        <section className="panel">
          {loading ? (
            <SkeletonNuevoPedido />
          ) : (
            <div className="content-loaded">
              <h2>Nuevo pedido</h2>
              <form className="inline-form" onSubmit={handleSubmitPedido(handleCrearPedido)}>
                <div>
                  <select {...registerPedido('menuId', { required: 'Debe seleccionar un menú' })}>
                    <option value="">Seleccionar menú</option>
                    {menusActivos.map((menu) => (
                      <option key={menu.id} value={menu.id}>
                        {menu.nombre} — ${Number(menu.precio).toFixed(2)}
                      </option>
                    ))}
                  </select>
                  {errorsPedido.menuId && <span className="error-text">{errorsPedido.menuId.message}</span>}
                </div>
                <div>
                  <input
                    type="number"
                    style={{ width: '60px' }}
                    placeholder="Cant."
                    {...registerPedido('cantidad', {
                      required: 'La cantidad es requerida',
                      min: { value: 1, message: 'La cantidad debe ser mayor a 0' },
                      valueAsNumber: true
                    })}
                  />
                  {errorsPedido.cantidad && <span className="error-text">{errorsPedido.cantidad.message}</span>}
                </div>
                <div>
                  <select {...registerPedido('puntoEntrega', { required: 'Punto de entrega requerido' })}>
                    <option value="">Punto de entrega</option>
                    {PUNTOS_ENTREGA.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  {errorsPedido.puntoEntrega && <span className="error-text">{errorsPedido.puntoEntrega.message}</span>}
                </div>
                <div>
                  <select {...registerPedido('turno', { required: 'Turno requerido' })}>
                    <option value="">Turno</option>
                    {TURNOS.map(t => (
                      <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                  {errorsPedido.turno && <span className="error-text">{errorsPedido.turno.message}</span>}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Observaciones (opcional)"
                    style={{ width: '150px' }}
                    {...registerPedido('observaciones')}
                  />
                </div>
                <button type="submit" disabled={Object.keys(errorsPedido).length > 0}>Crear</button>
              </form>
            </div>
          )}
        </section>
      )}

      {rol === 'admin' && hayFiltrosActivos && (
        <section className="panel compact filtros-activos-panel">
          <p className="filtros-activos-label">
            🔍 Filtrando por:
            {filters.estado && <span className="filtro-chip">{filters.estado}</span>}
            {filters.fecha && <span className="filtro-chip">📅 {filters.fecha}</span>}
            {filters.usuarioId && (
              <span className="filtro-chip">
                👤 {usuarios.find((u) => String(u.id) === filters.usuarioId)?.nombre || `Usuario #${filters.usuarioId}`}
              </span>
            )}
            {filters.menuId && (
              <span className="filtro-chip">
                🍱 {menus.find((m) => String(m.id) === filters.menuId)?.nombre || `Menú #${filters.menuId}`}
              </span>
            )}
            <span className="filtros-resultado">— {pedidos.length} resultado{pedidos.length !== 1 ? 's' : ''}</span>
          </p>
        </section>
      )}

      {message && <p className="notice">{message}</p>}

      <section className="table-panel">
        {loading ? (
          <SkeletonTabla filas={7} cols={8} />
        ) : pedidos.length === 0 ? (
          <p style={{ padding: '24px', color: '#627d98', textAlign: 'center' }}>
            No se encontraron pedidos con los filtros seleccionados.
          </p>
        ) : (
          <table className="content-loaded">
            <thead>
              <tr>
                <th>ID</th>
                <th>Menú</th>
                <th>Usuario</th>
                <th>Cantidad</th>
                <th>Entrega</th>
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
                  <td><small>{pedido.puntoEntrega || '—'}</small></td>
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
