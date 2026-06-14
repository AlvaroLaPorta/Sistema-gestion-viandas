import React from 'react';
import { Link } from 'react-router-dom';
import { IconMenu, IconSettings } from './Icons/MenuIcons';

const Sidebar = ({ usuario, logout }) => (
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
);

export default Sidebar;
