import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { useTheme } from '../components/common/ThemeContext';

const ConfigPage = () => {
  const { usuario } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <Link to="/pedidos" style={{ fontSize: '14px', marginBottom: '8px', display: 'inline-block' }}>← Volver al inicio</Link>
          <h1>Configuración</h1>
          <p>{usuario?.nombre} — Ajustes del sistema</p>
        </div>
      </header>

      <section className="panel content-loaded">
        <h2>Preferencias de Apariencia</h2>
        <div className="form">
          <label className="md-label--row" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input
              type="checkbox"
              checked={isDarkMode}
              onChange={toggleDarkMode}
              style={{ width: '20px', height: '20px' }}
            />
            <span style={{ fontSize: '16px', fontWeight: '500' }}>Activar Modo Oscuro</span>
          </label>
          <p className="hint">Cambia el aspecto visual de la aplicación para reducir la fatiga ocular.</p>
        </div>
      </section>

      <section className="panel content-loaded">
        <h2>Información de la Cuenta</h2>
        <dl>
          <dt>Nombre:</dt>
          <dd>{usuario?.nombre}</dd>
          <dt>Email:</dt>
          <dd>{usuario?.email}</dd>
          <dt>Rol:</dt>
          <dd style={{ textTransform: 'capitalize' }}>{usuario?.rol}</dd>
        </dl>
      </section>
    </main>
  );
};

export default ConfigPage;
