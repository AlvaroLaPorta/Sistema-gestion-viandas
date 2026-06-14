import React from 'react';

const FilterBar = ({ filters, setFilter, rol, usuarios, TIPOS, hayFiltrosActivos, limpiarFiltros }) => (
  <section className="toolbar filters-bar" style={{ flexWrap: 'wrap', gap: '16px' }}>
    <label>
      Estado
      <select id="filtro-estado" value={filters.estado} onChange={(e) => setFilter('estado', e.target.value)}>
        <option value="">Todos</option>
        <option value="pendiente">Pendiente</option>
        <option value="confirmado">Confirmado</option>
        <option value="cancelado">Cancelado</option>
        <option value="entregado">Entregado</option>
      </select>
    </label>

    <label>
      Fecha
      <input
        id="filtro-fecha"
        type="date"
        value={filters.fecha}
        onChange={(e) => setFilter('fecha', e.target.value)}
      />
    </label>

    <label>
      Tipo Menú
      <select id="filtro-tipo" value={filters.tipo} onChange={(e) => setFilter('tipo', e.target.value)}>
        <option value="">Cualquiera</option>
        {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
      </select>
    </label>

    <label>
      Ordenar por
      <select id="filtro-sort" value={filters.sortBy} onChange={(e) => setFilter('sortBy', e.target.value)}>
        <option value="createdAt">Fecha Creación</option>
        <option value="total">Importe Total</option>
        <option value="cantidad">Cantidad</option>
      </select>
    </label>

    <label>
      Sentido
      <select id="filtro-order" value={filters.order} onChange={(e) => setFilter('order', e.target.value)}>
        <option value="DESC">Descendente</option>
        <option value="ASC">Ascendente</option>
      </select>
    </label>

    {rol === 'admin' && (
      <>
        <label className="filter-advanced">
          Usuario
          <select
            id="filtro-usuario"
            value={filters.usuarioId}
            onChange={(e) => setFilter('usuarioId', e.target.value)}
          >
            <option value="">Todos los usuarios</option>
            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre}
              </option>
            ))}
          </select>
        </label>
      </>
    )}

    {hayFiltrosActivos && (
      <button
        id="btn-limpiar-filtros"
        className="secondary btn-limpiar"
        onClick={limpiarFiltros}
      >
        ✕ Limpiar
      </button>
    )}
  </section>
);

export default FilterBar;
