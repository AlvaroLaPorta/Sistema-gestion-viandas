import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const navigationItems = [
  { to: '/pedidos', label: 'Pedidos' },
  { to: '/pedidos/1', label: 'Detalle' },
];

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div>
        <p className="eyebrow">Proyecto Parcial</p>
        <h1>TP Integrador</h1>
        <p className="sidebar-copy">
          Base de frontend para gestionar pedidos, ver detalles y conectar la sesión a la API.
        </p>
      </div>

      <nav className="nav-list">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="button secondary" onClick={logout}>
        Cerrar sesión
      </button>
    </aside>
  );
}