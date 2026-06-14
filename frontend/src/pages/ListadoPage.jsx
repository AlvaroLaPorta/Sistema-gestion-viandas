import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../components/auth/AuthContext';
import { createPedido, getMenus, getPedidos, getUsuarios } from '../services/api.service';
import { SkeletonTabla, SkeletonNuevoPedido } from '../components/common/Skeleton';

const FILTERS_INIT = { estado: '', fecha: '', usuarioId: '', menuId: '', tipo: '', sortBy: 'createdAt', order: 'DESC', page: 1 };

const ListadoPage = () => {
  const { usuario, rol, logout } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [menus, setMenus] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [filters, setFilters] = useState(FILTERS_INIT);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const getLocalToday = () => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('T')[0];
  };

  const getLocalTomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('T')[0];
  };

  const tomorrowStr = getLocalTomorrow();

  const { register: registerPedido, handleSubmit: handleSubmitPedido, formState: { errors: errorsPedido }, reset: resetPedido, watch: watchPedido } = useForm({
    defaultValues: { menuId: '', cantidad: 1, fecha: tomorrowStr }
  });

  const watchFecha = watchPedido('fecha');

  const params = useMemo(
    () => Object.fromEntries(Object.entries(filters).filter(([, v]) => v)),
    [filters]
  );

  const hayFiltrosActivos = Object.entries(filters).some(([k, v]) => v && k !== 'sortBy' && k !== 'order' && k !== 'page');

  const cargarDatos = async () => {
    setLoading(true);
    const requests = [getPedidos(params), getMenus()];
    if (rol === 'admin') requests.push(getUsuarios());

    const [pedidosRes, menusRes, usuariosRes] = await Promise.all(requests);
    const pedidosData = pedidosRes.data;
    setPedidos(Array.isArray(pedidosData) ? pedidosData : (pedidosData.data ?? []));
    setTotal(pedidosData.total || 0);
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
      resetPedido({ menuId: '', cantidad: 1, fecha: tomorrowStr });
      setMessage('Pedido creado correctamente');
      await cargarDatos();
    } catch (err) {
      setMessage(err.response?.data?.message || 'No se pudo crear el pedido');
    }
  };

  const limpiarFiltros = () => setFilters(FILTERS_INIT);
  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value, page: key === 'page' ? value : 1 }));
  const menusActivos = menus.filter((m) => m.activo);
  const menusFiltrados = menusActivos.filter((m) => !watchFecha || m.fecha === watchFecha);

  const PUNTOS_ENTREGA = ['Recepción PB', 'Comedor 1er Piso', 'Anexo B'];
  const TURNOS = ['mañana', 'tarde', 'noche'];
  const TIPOS = ['Normal', 'Vegetariano', 'Sin TACC'];

  const totalPages = Math.ceil(total / (parseInt(params.limit) || 10));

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
            <>
              <Link to="/admin/resumen">
                <button className="secondary">📊 Ver Resumen</button>
              </Link>
              <Link to="/admin/menus">
                <button>🍱 Gestionar Menús</button>
              </Link>
            </>
          )}
          <button className="secondary" onClick={logout}>Salir</button>
        </div>
      </header>

      <section className="toolbar filters-bar" style={{ flexWrap: 'wrap', gap: '16px' }}>
        <label>
          Estado
          <select id="filtro-estado" value={filters.estado} onChange={(e) => setFilter('estado', e.target.value)}>
            <option value="">Todos</option>
            <option value="pendiente">Pendiente</option>
            <option value="confirmado">Confirmado</option>
            <option value="cancelado">Cancelado</option>
            <option value="entregado">Entregado</option>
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

        <label>
          Tipo Menú
          <select id="filtro-tipo" value={filters.tipo} onChange={(e) => setFilter('tipo', e.target.value)}>
            <option value="">Cualquiera</option>
            {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>

        <label>
          Ordenar por
          <select id="filtro-sort" value={filters.sortBy} onChange={(e) => setFilter('sortBy', e.target.value)}>
            <option value="createdAt">Fecha Creación</option>
            <option value="total">Importe Total</option>
            <option value="cantidad">Cantidad</option>
          </select>
        </label>

        <label>
          Sentido
          <select id="filtro-order" value={filters.order} onChange={(e) => setFilter('order', e.target.value)}>
            <option value="DESC">Descendente</option>
            <option value="ASC">Ascendente</option>
          </select>
        </label>

        {rol === 'admin' && (
          <>
            <label className="filter-advanced">
              Usuario
              <select
                id="filtro-usuario"
                value={filters.usuarioId}
                onChange={(e) => setFilter('usuarioId', e.target.value)}
              >
                <option value="">Todos los usuarios</option>
                {usuarios.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nombre}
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
                <label>
                  <span>Fecha</span>
                  <input
                    type="date"
                    {...registerPedido('fecha', { required: 'Fecha requerida' })}
                  />
                  {errorsPedido.fecha && <span className="error-text">{errorsPedido.fecha.message}</span>}
                </label>
                <label>
                  <span>Menú</span>
                  <select {...registerPedido('menuId', { required: 'Debe seleccionar un menú' })}>
                    <option value="">Seleccionar menú</option>
                    {menusFiltrados.map((menu) => (
                      <option key={menu.id} value={menu.id}>
                        {menu.nombre} ({menu.tipo}) — ${Number(menu.precio).toFixed(2)}
                      </option>
                    ))}
                  </select>
                  {errorsPedido.menuId && <span className="error-text">{errorsPedido.menuId.message}</span>}
                  {menusFiltrados.length === 0 && watchFecha && (
                    <span className="error-text" style={{ display: 'block' }}>No hay menús para esta fecha</span>
                  )}
                </label>
                <label>
                  <span>Cant.</span>
                  <input
                    type="number"
                    style={{ width: '80px' }}
                    placeholder="Cant."
                    {...registerPedido('cantidad', {
                      required: 'La cantidad es requerida',
                      min: { value: 1, message: 'La cantidad debe ser mayor a 0' },
                      valueAsNumber: true
                    })}
                  />
                  {errorsPedido.cantidad && <span className="error-text">{errorsPedido.cantidad.message}</span>}
                </label>
                <label>
                  <span>Entrega</span>
                  <select {...registerPedido('puntoEntrega', { required: 'Punto de entrega requerido' })}>
                    <option value="">Punto de entrega</option>
                    {PUNTOS_ENTREGA.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  {errorsPedido.puntoEntrega && <span className="error-text">{errorsPedido.puntoEntrega.message}</span>}
                </label>
                <label>
                  <span>Turno</span>
                  <select {...registerPedido('turno', { required: 'Turno requerido' })}>
                    <option value="">Turno</option>
                    {TURNOS.map(t => (
                      <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                  {errorsPedido.turno && <span className="error-text">{errorsPedido.turno.message}</span>}
                </label>
                <label>
                  <span>Notas</span>
                  <input
                    type="text"
                    placeholder="Observaciones (opcional)"
                    style={{ width: '180px' }}
                    {...registerPedido('observaciones')}
                  />
                </label>
                <div style={{ alignSelf: 'flex-end', paddingBottom: '4px' }}>
                  <button type="submit" disabled={Object.keys(errorsPedido).length > 0 || menusFiltrados.length === 0}>Crear</button>
                </div>
              </form>
            </div>
          )}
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
          <>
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

            {totalPages > 1 && (
              <div className="pagination" style={{ display: 'flex', gap: '8px', padding: '16px', justifyContent: 'center' }}>
                <button 
                  className="secondary" 
                  disabled={filters.page <= 1}
                  onClick={() => setFilter('page', filters.page - 1)}
                >
                  Anterior
                </button>
                <span style={{ alignSelf: 'center' }}>Página {filters.page} de {totalPages}</span>
                <button 
                  className="secondary" 
                  disabled={filters.page >= totalPages}
                  onClick={() => setFilter('page', filters.page + 1)}
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
};

export default ListadoPage;
