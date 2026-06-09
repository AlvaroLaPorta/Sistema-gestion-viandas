import Boton from './Boton';

export default function Formulario() {
  return (
    <form className="surface-card field-grid">
      <p className="eyebrow">Nuevo pedido</p>

      <label className="field">
        <span>Cliente</span>
        <input type="text" placeholder="Nombre completo" />
      </label>

      <label className="field">
        <span>Detalle</span>
        <textarea rows="4" placeholder="Observaciones del pedido" />
      </label>

      <Boton type="submit">Guardar pedido</Boton>
    </form>
  );
}