import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../components/auth/AuthContext';
import { createPedido, getMenus, getPedidos, getUsuarios } from '../services/api.service';

import FilterBar from '../components/FilterBar';
import PedidoForm from '../components/PedidoForm';
import PedidosTable from '../components/PedidosTable';
import Pagination from '../components/Pagination';

const FILTERS_INIT = { estado: '', fecha: '', usuarioId: '', menuId: '', tipo: '', sortBy: 'createdAt', order: 'DESC', page: 1 };
const PUNTOS_ENTREGA = ['Recepción PB', 'Comedor 1er Piso', 'Anexo B'];
const TURNOS = ['mañana', 'tarde', 'noche'];
const TIPOS = ['Normal', 'Vegetariano', 'Sin TACC'];

const ListadoPage = () => {
  const { usuario, rol, logout } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [menus, setMenus] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [filters, setFilters] = useState(FILTERS_INIT);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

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

      <FilterBar 
        filters={filters}
        setFilter={setFilter}
        rol={rol}
        usuarios={usuarios}
        TIPOS={TIPOS}
        hayFiltrosActivos={hayFiltrosActivos}
        limpiarFiltros={limpiarFiltros}
      />

      {rol === 'usuario' && (
        <PedidoForm 
          loading={loading}
          handleSubmit={handleSubmitPedido}
          handleCrearPedido={handleCrearPedido}
          register={registerPedido}
          errors={errorsPedido}
          menusFiltrados={menusFiltrados}
          watchFecha={watchFecha}
          PUNTOS_ENTREGA={PUNTOS_ENTREGA}
          TURNOS={TURNOS}
        />
      )}

      {message && <p className="notice">{message}</p>}

      <section className="table-panel">
        <PedidosTable loading={loading} pedidos={pedidos} />
        <Pagination page={filters.page} totalPages={totalPages} setFilter={setFilter} />
      </section>
    </main>
  );
};

export default ListadoPage;
