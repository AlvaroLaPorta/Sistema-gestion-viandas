import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: 'admin@viandas.com', password: 'admin123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/pedidos" replace />;

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate('/pedidos');
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="login-panel content-loaded">
        <div className="login-logo" aria-hidden="true">🍱</div>
        <h1>TP Viandas</h1>
        <p className="login-subtitle">Sistema de gestión de pedidos</p>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>
          <label>
            Contraseña
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading
              ? <span className="btn-spinner">Ingresando…</span>
              : 'Ingresar'}
          </button>
        </form>
        <div className="login-hint">
          <p><strong>Admin:</strong> admin@viandas.com / admin123</p>
          <p><strong>Usuario:</strong> ana@viandas.com / usuario123</p>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
