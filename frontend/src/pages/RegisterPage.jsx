import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../components/auth/AuthContext';
import { registerRequest } from '../services/api.service';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    defaultValues: { nombre: '', email: '', password: '', confirmPassword: '' }
  });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/pedidos" replace />;

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      setError('confirmPassword', { message: 'Las contraseñas no coinciden' });
      return;
    }

    setLoading(true);
    try {
      await registerRequest({
        nombre: data.nombre,
        email: data.email,
        password: data.password
      });
      // Redirigir al login tras registro exitoso
      navigate('/login', { state: { message: 'Registro exitoso. Ya puedes iniciar sesión.' } });
    } catch (err) {
      const message = err.response?.data?.message || 'Error al registrar usuario';
      setError('root', { message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="login-panel content-loaded">
        <div className="login-logo" aria-hidden="true">🍱</div>
        <h1>Crear Cuenta</h1>
        <p className="login-subtitle">Únete al sistema de gestión de viandas</p>
        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <label>
            Nombre Completo
            <input
              type="text"
              {...register('nombre', { required: 'Nombre requerido' })}
            />
            {errors.nombre && <span className="error-text">{errors.nombre.message}</span>}
          </label>
          <label>
            Email
            <input
              type="email"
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
              {...register('password', { 
                required: 'Contraseña requerida',
                minLength: { value: 6, message: 'Mínimo 6 caracteres' }
              })}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </label>
          <label>
            Confirmar Contraseña
            <input
              type="password"
              {...register('confirmPassword', { required: 'Confirma tu contraseña' })}
            />
            {errors.confirmPassword && <span className="error-text">{errors.confirmPassword.message}</span>}
          </label>
          
          {errors.root && <p className="error">{errors.root.message}</p>}
          
          <button type="submit" disabled={loading}>
            {loading ? <span className="btn-spinner">Registrando…</span> : 'Registrarse'}
          </button>
        </form>
        
        <div className="login-footer">
          <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
        </div>
      </section>
    </main>
  );
};

export default RegisterPage;
