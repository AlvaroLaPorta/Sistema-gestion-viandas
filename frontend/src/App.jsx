import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import ListadoPedidos from './pages/ListadoPedidos';
import Resumen from './pages/Resumen';

const navigationItems = [
  { to: '/pedidos', label: 'Pedidos' },
  { to: '/resumen', label: 'Resumen' },
  { to: '/login', label: 'Acceso' },
];

function Shell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Proyecto Parcial</p>
          <h1>TP Integrador</h1>
          <p className="sidebar-copy">
            Base de frontend para gestionar pedidos, ver resúmenes y conectar con la API.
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
      </aside>

      <main className="content-panel">
        <section className="hero-card">
          <div>
            <p className="eyebrow">React + Vite</p>
            <h2>Una base clara para el flujo de pedidos</h2>
            <p>
              La interfaz ya separa páginas, componentes y servicios HTTP para crecer sin mezclar responsabilidades.
            </p>
          </div>
          <div className="hero-stat">
            <span>Arquitectura</span>
            <strong>Pages / Components / Services</strong>
          </div>
        </section>

        <Routes>
          <Route path="/" element={<Navigate to="/pedidos" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/pedidos" element={<ListadoPedidos />} />
          <Route path="/resumen" element={<Resumen />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return <Shell />;
}