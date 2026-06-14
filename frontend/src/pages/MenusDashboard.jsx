import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../components/auth/AuthContext';
import {
  deleteMenu,
  getMenus,
  toggleMenu,
} from '../services/menus.service';

import { IconPlus } from '../components/Icons/MenuIcons';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import MenuFilters from '../components/MenuFilters';
import MenusTable from '../components/MenusTable';
import MenuModal from '../components/MenuModal';
import ConfirmModal from '../components/ConfirmModal';
import Toast from '../components/Toast';

const MenusDashboard = () => {
  const { usuario, logout } = useAuth();

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterActivo, setFilterActivo] = useState('todos');
  const [toast, setToast] = useState(null);

  /* Modal state: null | { type: 'create' } | { type: 'edit', menu } | { type: 'delete', menu } */
  const [modal, setModal] = useState(null);

  const showToast = (message, type = 'success') =>
    setToast({ message, type });

  const cargarMenus = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getMenus();
      const lista = Array.isArray(data) ? data : (data.data ?? []);
      setMenus(lista);
    } catch {
      showToast('No se pudieron cargar los menús', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { cargarMenus(); }, [cargarMenus]);

  /* Filtrado local */
  const filtered = menus.filter((m) => {
    const matchSearch = m.nombre?.toLowerCase().includes(search.toLowerCase());
    const matchActivo =
      filterActivo === 'todos' ||
      (filterActivo === 'activos' && m.activo) ||
      (filterActivo === 'inactivos' && !m.activo);
    return matchSearch && matchActivo;
  });

  /* Estadísticas */
  const totalActivos = menus.filter((m) => m.activo).length;
  const totalInactivos = menus.length - totalActivos;
  const hoy = new Date().toISOString().slice(0, 10);
  const hoyCount = menus.filter((m) => m.fecha === hoy).length;

  /* Handlers */
  const handleSaved = async (msg) => {
    setModal(null);
    showToast(msg);
    await cargarMenus();
  };

  const handleToggle = async (menu) => {
    try {
      await toggleMenu(menu.id, !menu.activo);
      showToast(`Menú ${!menu.activo ? 'activado' : 'desactivado'} correctamente`);
      await cargarMenus();
    } catch {
      showToast('No se pudo cambiar el estado del menú', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteMenu(modal.menu.id);
      setModal(null);
      showToast('Menú eliminado correctamente');
      await cargarMenus();
    } catch {
      showToast('No se pudo eliminar el menú', 'error');
    }
  };

  const handleCopy = (menu) => {
    const { id, createdAt, updatedAt, ...rest } = menu;
    setModal({ type: 'create', menu: rest });
  };

  return (
    <div className="md-page">
      <Sidebar usuario={usuario} logout={logout} />

      <main className="md-content">
        <header className="md-header">
          <div>
            <h1 className="md-header__title">Gestión de Menús</h1>
            <p className="md-header__subtitle">Creá, editá y administrá la oferta gastronómica</p>
          </div>
          <button
            id="btn-nuevo-menu"
            className="md-btn md-btn--primary md-btn--lg"
            onClick={() => setModal({ type: 'create' })}
          >
            <IconPlus /> Nuevo menú
          </button>
        </header>

        <section className="md-stats-row" aria-label="Resumen">
          <StatCard label="Total de menús" value={menus.length} accent="#f97316" />
          <StatCard label="Activos" value={totalActivos} accent="#22c55e" />
          <StatCard label="Inactivos" value={totalInactivos} accent="#94a3b8" />
          <StatCard label="Menús de hoy" value={hoyCount} accent="#a855f7" />
        </section>

        <MenuFilters
          search={search}
          setSearch={setSearch}
          filterActivo={filterActivo}
          setFilterActivo={setFilterActivo}
        />

        <section className="md-table-wrapper">
          <MenusTable
            loading={loading}
            filtered={filtered}
            search={search}
            onEdit={(menu) => setModal({ type: 'edit', menu })}
            onCopy={handleCopy}
            onToggle={handleToggle}
            onDelete={(menu) => setModal({ type: 'delete', menu })}
            onNew={() => setModal({ type: 'create' })}
          />
        </section>

        <p className="md-count-label">
          {filtered.length} menú{filtered.length !== 1 ? 's' : ''} mostrado{filtered.length !== 1 ? 's' : ''}
          {menus.length !== filtered.length ? ` de ${menus.length}` : ''}
        </p>
      </main>

      {modal?.type === 'create' && (
        <MenuModal menu={modal.menu || null} onClose={() => setModal(null)} onSaved={handleSaved} />
      )}
      {modal?.type === 'edit' && (
        <MenuModal menu={modal.menu} onClose={() => setModal(null)} onSaved={handleSaved} />
      )}
      {modal?.type === 'delete' && (
        <ConfirmModal
          menu={modal.menu}
          onClose={() => setModal(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default MenusDashboard;
