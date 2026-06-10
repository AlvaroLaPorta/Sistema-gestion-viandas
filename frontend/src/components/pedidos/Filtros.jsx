export default function Filtros({ value, onChange }) {
  return (
    <section className="surface-card field-grid">
      <p className="eyebrow">Filtros</p>
      <label className="field">
        <span>Búsqueda</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Cliente, menú o estado"
        />
      </label>
    </section>
  );
}