import Boton from '../components/Boton';

export default function Login() {
  return (
    <section className="surface-card">
      <p className="eyebrow">Acceso</p>
      <h2>Ingresar al panel</h2>
      <p className="section-copy">
        Base para autenticación y sesiones. Aquí luego se conectará el flujo real contra la API.
      </p>

      <form className="field-grid">
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" placeholder="usuario@ejemplo.com" />
        </label>

        <label className="field">
          <span>Contraseña</span>
          <input type="password" name="password" placeholder="••••••••" />
        </label>

        <Boton>Entrar</Boton>
      </form>
    </section>
  );
}