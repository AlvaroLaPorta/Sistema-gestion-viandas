import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    login(`token:${email || 'demo'}:${password || 'demo'}`);
    navigate('/pedidos', { replace: true });
  };

  return (
    <main className="auth-shell">
      <section className="surface-card auth-card">
        <p className="eyebrow">Acceso</p>
        <h2>Ingresar al panel</h2>
        <p className="section-copy">Base para autenticación y sesión local. Luego se conectará a la API real.</p>

        <form className="field-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="usuario@ejemplo.com" />
          </label>

          <label className="field">
            <span>Contraseña</span>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" />
          </label>

          <button className="button" type="submit">
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}