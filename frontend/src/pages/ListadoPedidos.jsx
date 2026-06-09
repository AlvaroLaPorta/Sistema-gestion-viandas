import Formulario from '../components/Formulario';
import TablaPedidos from '../components/TablaPedidos';

const pedidos = [
  { id: 1, cliente: 'Ana Torres', menu: 'Vegetariano', estado: 'Confirmado' },
  { id: 2, cliente: 'Luis Pérez', menu: 'Ejecutivo', estado: 'Pendiente' },
  { id: 3, cliente: 'Marta Díaz', menu: 'Sin TACC', estado: 'Confirmado' },
];

export default function ListadoPedidos() {
  return (
    <section className="surface-card">
      <p className="eyebrow">Pedidos</p>
      <h2>Listado y carga</h2>
      <p className="section-copy">Pantalla base para administrar pedidos y ver su estado en tiempo real.</p>

      <div className="section-grid">
        <Formulario />
        <TablaPedidos pedidos={pedidos} />
      </div>
    </section>
  );
}