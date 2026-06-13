import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import {
  createMenu,
  deleteMenu,
  getMenus,
  toggleMenu,
  updateMenu,
} from '../services/menus.service';

/* ─── Estado vacío del formulario ─── */
const EMPTY_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  fecha: '',
  cupoDiario: '',
  activo: true,
};

/* ─── Íconos SVG inline ─── */
const IconPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const IconEdit = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const IconTrash = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
  </svg>
);
const IconToggle = ({ activo }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {activo
      ? <><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></>
      : <><path d="M6 8h12v9a4 4 0 0 1-4 4H6a4 4 0 0 1 0-8H5" /><line x1="1" y1="12" x2="5" y2="12" /></>}
  </svg>
);
const IconClose = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const IconCopy = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
const IconMenu = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3h18v3H3z" /><path d="M3 10h18v3H3z" /><path d="M3 17h18v3H3z" />
  </svg>
);
const IconSettings = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

/* ─── Componente Toast ─── */
const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  return (
    <div className={`md-toast md-toast--${toast.type}`}>
      <span>{toast.message}</span>
      <button className="md-toast__close" onClick={onClose} aria-label="Cerrar">
        <IconClose />
      </button>
    </div>
  );
};

/* ─── Modal de Crear / Editar ─── */
const MenuModal = ({ menu, onClose, onSaved }) => {
  const isEditing = Boolean(menu?.id);
  const [form, setForm] = useState(
    menu
      ? {
          nombre: menu.nombre ?? '',
          descripcion: menu.descripcion ?? '',
          precio: menu.precio ?? '',
          fecha: menu.fecha ?? '',
          cupoDiario: menu.cupoDiario ?? '',
          activo: menu.activo ?? true,
        }
      : EMPTY_FORM
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return; }
    if (!form.precio || Number(form.precio) <= 0) { setError('El precio debe ser mayor a 0'); return; }
    if (!form.fecha) { setError('La fecha es obligatoria'); return; }
    if (!form.cupoDiario || Number(form.cupoDiario) <= 0) { setError('El cupo debe ser mayor a 0'); return; }

    setSaving(true);
    try {
      const payload = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
        fecha: form.fecha,
        cupoDiario: Number(form.cupoDiario),
        activo: form.activo,
      };
      if (isEditing) {
        await updateMenu(menu.id, payload);
      } else {
        await createMenu(payload);
      }
      onSaved(isEditing ? 'Menú actualizado correctamente' : 'Menú creado correctamente');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el menú');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="md-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="md-modal" role="dialog" aria-modal="true">
        <div className="md-modal__header">
          <h2>{isEditing ? 'Editar menú' : 'Nuevo menú'}</h2>
          <button className="md-icon-btn" onClick={onClose} aria-label="Cerrar">
            <IconClose />
          </button>
        </div>

        <form className="md-modal__body" onSubmit={handleSubmit} noValidate>
          {error && <p className="md-field-error">{error}</p>}

          <div className="md-field-group md-field-group--2col">
            <label className="md-label">
              Nombre del menú *
              <input
                className="md-input"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: Milanesa con papas"
                autoFocus
              />
            </label>
            <label className="md-label">
              Precio ($) *
              <input
                className="md-input"
                name="precio"
                type="number"
                min="0.01"
                step="0.01"
                value={form.precio}
                onChange={handleChange}
                placeholder="0.00"
              />
            </label>
          </div>

          <label className="md-label">
            Descripción
            <textarea
              className="md-input md-textarea"
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Ingredientes, opciones, alérgenos..."
              rows={3}
            />
          </label>

          <div className="md-field-group md-field-group--2col">
            <label className="md-label">
              Fecha *
              <input
                className="md-input"
                name="fecha"
                type="date"
                value={form.fecha}
                onChange={handleChange}
              />
            </label>
            <label className="md-label">
              Cupo diario *
              <input
                className="md-input"
                name="cupoDiario"
                type="number"
                min="1"
                value={form.cupoDiario}
                onChange={handleChange}
                placeholder="50"
              />
            </label>
          </div>

          {isEditing && (
            <label className="md-label md-label--row">
              <input
                className="md-checkbox"
                name="activo"
                type="checkbox"
                checked={form.activo}
                onChange={handleChange}
              />
              Menú activo (visible para los usuarios)
            </label>
          )}

          <div className="md-modal__actions">
            <button type="button" className="md-btn md-btn--ghost" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="md-btn md-btn--primary" disabled={saving}>
              {saving ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Crear menú'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ─── Modal de confirmación de borrado ─── */
const ConfirmModal = ({ menu, onClose, onConfirm }) => (
  <div className="md-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="md-modal md-modal--sm" role="dialog" aria-modal="true">
      <div className="md-modal__header">
        <h2>Eliminar menú</h2>
        <button className="md-icon-btn" onClick={onClose} aria-label="Cerrar"><IconClose /></button>
      </div>
      <div className="md-modal__body">
        <p className="md-confirm-text">
          ¿Estás seguro de que querés eliminar <strong>"{menu?.nombre}"</strong>?
          <br />
          <span className="md-confirm-warning">Esta acción no se puede deshacer.</span>
        </p>
        <div className="md-modal__actions">
          <button className="md-btn md-btn--ghost" onClick={onClose}>Cancelar</button>
          <button className="md-btn md-btn--danger" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Estadísticas resumen ─── */
const StatCard = ({ label, value, accent }) => (
  <div className="md-stat" style={{ '--accent': accent }}>
    <span className="md-stat__value">{value}</span>
    <span className="md-stat__label">{label}</span>
  </div>
);

/* ─── Página principal del Dashboard ─── */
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
      // Soporte tanto para array directo como para respuesta paginada { data: [...] }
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

  /* ─── Render ─── */
  return (
    <div className="md-page">
      {/* ── Sidebar ── */}
      <aside className="md-sidebar">
        <div className="md-sidebar__brand">
          <span className="md-sidebar__logo">🍱</span>
          <span className="md-sidebar__name">ViandApp</span>
        </div>
        <nav className="md-sidebar__nav">
          <Link to="/pedidos" className="md-nav-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
            </svg>
            Pedidos
          </Link>
          <Link to="/admin/menus" className="md-nav-link md-nav-link--active">
            <IconMenu />
            <span>Menús</span>
          </Link>
          <Link to="/configuracion" className="md-nav-link">
            <IconSettings />
            <span>Configuración</span>
          </Link>
        </nav>
        <div className="md-sidebar__footer">
          <div className="md-user-chip">
            <div className="md-avatar">{usuario?.nombre?.[0]?.toUpperCase() ?? 'A'}</div>
            <div>
              <p className="md-user-chip__name">{usuario?.nombre}</p>
              <p className="md-user-chip__role">Administrador</p>
            </div>
          </div>
          <button className="md-btn md-btn--ghost md-btn--sm" onClick={logout}>
            Salir
          </button>
        </div>
      </aside>

      {/* ── Contenido principal ── */}
      <main className="md-content">
        {/* Header */}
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

        {/* Stats */}
        <section className="md-stats-row" aria-label="Resumen">
          <StatCard label="Total de menús" value={menus.length} accent="#f97316" />
          <StatCard label="Activos" value={totalActivos} accent="#22c55e" />
          <StatCard label="Inactivos" value={totalInactivos} accent="#94a3b8" />
          <StatCard label="Menús de hoy" value={hoyCount} accent="#a855f7" />
        </section>

        {/* Filtros */}
        <section className="md-filters">
          <input
            className="md-input md-search"
            type="search"
            placeholder="🔍  Buscar por nombre…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="input-buscar-menu"
          />
          <div className="md-filter-tabs">
            {['todos', 'activos', 'inactivos'].map((f) => (
              <button
                key={f}
                className={`md-tab ${filterActivo === f ? 'md-tab--active' : ''}`}
                onClick={() => setFilterActivo(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </section>

        {/* Tabla */}
        <section className="md-table-wrapper">
          {loading ? (
            <div className="md-skeleton-list">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="md-skeleton-row" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="md-empty">
              <span className="md-empty__icon">🍽️</span>
              <p>{search ? 'No se encontraron menús con ese nombre.' : 'No hay menús cargados todavía.'}</p>
              {!search && (
                <button className="md-btn md-btn--primary" onClick={() => setModal({ type: 'create' })}>
                  <IconPlus /> Crear primer menú
                </button>
              )}
            </div>
          ) : (
            <table className="md-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Fecha</th>
                  <th>Precio</th>
                  <th>Cupo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((menu) => (
                  <tr key={menu.id} className={!menu.activo ? 'md-row--inactive' : ''}>
                    <td className="md-cell--name">{menu.nombre}</td>
                    <td className="md-cell--desc">{menu.descripcion || <em className="md-muted">—</em>}</td>
                    <td>
                      <span className="md-date-badge">
                        {menu.fecha
                          ? new Date(menu.fecha + 'T00:00:00').toLocaleDateString('es-AR', {
                              day: '2-digit', month: 'short', year: 'numeric',
                            })
                          : '—'}
                      </span>
                    </td>
                    <td className="md-cell--price">${Number(menu.precio || 0).toFixed(2)}</td>
                    <td>
                      <span className="md-cupo-badge">{menu.cupoDiario ?? '—'}</span>
                    </td>
                    <td>
                      <span className={`md-status-badge ${menu.activo ? 'md-status-badge--active' : 'md-status-badge--inactive'}`}>
                        {menu.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="md-actions">
                        <button
                          className="md-action-btn md-action-btn--edit"
                          title="Editar"
                          onClick={() => setModal({ type: 'edit', menu })}
                          id={`btn-editar-${menu.id}`}
                        >
                          <IconEdit />
                        </button>
                        <button
                          className="md-action-btn md-action-btn--copy"
                          title="Duplicar"
                          onClick={() => {
                            const { id, createdAt, updatedAt, ...rest } = menu;
                            setModal({ type: 'create', menu: rest });
                          }}
                          id={`btn-duplicar-${menu.id}`}
                        >
                          <IconCopy />
                        </button>
                        <button
                          className={`md-action-btn ${menu.activo ? 'md-action-btn--warn' : 'md-action-btn--ok'}`}
                          title={menu.activo ? 'Desactivar' : 'Activar'}
                          onClick={() => handleToggle(menu)}
                          id={`btn-toggle-${menu.id}`}
                        >
                          <IconToggle activo={menu.activo} />
                        </button>
                        <button
                          className="md-action-btn md-action-btn--danger"
                          title="Eliminar"
                          onClick={() => setModal({ type: 'delete', menu })}
                          id={`btn-eliminar-${menu.id}`}
                        >
                          <IconTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <p className="md-count-label">
          {filtered.length} menú{filtered.length !== 1 ? 's' : ''} mostrado{filtered.length !== 1 ? 's' : ''}
          {menus.length !== filtered.length ? ` de ${menus.length}` : ''}
        </p>
      </main>

      {/* ── Modales ── */}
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

      {/* ── Toast ── */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default MenusDashboard;
