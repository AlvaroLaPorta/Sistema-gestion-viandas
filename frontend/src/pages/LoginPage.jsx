import React, { useState } from 'react';
import { Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../components/auth/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    defaultValues: { email: '', password: '' }
  });
  const [loading, setLoading] = useState(false);

  const message = location.state?.message;

  if (isAuthenticated) return <Navigate to="/pedidos" replace />;

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data);
      navigate('/pedidos');
    } catch (err) {
      const message = err.response?.data?.message || 'Credenciales incorrectas';
      setError('root', { message });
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
        
        {message && <p className="success-message" style={{ color: 'green', marginBottom: '1rem', textAlign: 'center' }}>{message}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              {...register('email', {
                required: 'Email requerido',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email inválido'
                }
              })}
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </label>
          <label>
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              {...register('password', { required: 'Contraseña requerida' })}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </label>
          {errors.root && <p className="error">{errors.root.message}</p>}
          <button type="submit" disabled={loading}>
            {loading
              ? <span className="btn-spinner">Ingresando…</span>
              : 'Ingresar'}
          </button>
        </form>
        
        <div className="login-footer" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p>¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
        </div>

        <div className="login-hint">
          <p><strong>Admin:</strong> admin@viandas.com / admin123</p>
          <p><strong>Usuario:</strong> ana@viandas.com / usuario123</p>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
