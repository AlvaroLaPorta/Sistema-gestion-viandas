import Boton from '../components/Boton';

const metrics = [
  { label: 'Pedidos confirmados', value: '42' },
  { label: 'Pendientes', value: '8' },
  { label: 'Cupos disponibles', value: '12' },
];

export default function Resumen() {
  return (
    <section className="surface-card">
      <p className="eyebrow">Resumen</p>
      <h2>Indicadores del día</h2>
      <p className="section-copy">Espacio para el tablero ejecutivo y los cálculos de cupos diarios.</p>

      <div className="section-grid">
        {metrics.map((metric) => (
          <article key={metric.label} className="surface-card">
            <p className="muted">{metric.label}</p>
            <h3>{metric.value}</h3>
          </article>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <Boton variant="secondary">Exportar informe</Boton>
      </div>
    </section>
  );
}