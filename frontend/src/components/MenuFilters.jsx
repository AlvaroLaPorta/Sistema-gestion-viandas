import React from 'react';

const MenuFilters = ({ search, setSearch, filterActivo, setFilterActivo }) => (
  <section className="md-filters">
    <input
      className="md-input md-search"
      type="search"
      placeholder="🔍  Buscar por nombre…"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      id="input-buscar-menu"
    />
    <div className="md-filter-tabs">
      {['todos', 'activos', 'inactivos'].map((f) => (
        <button
          key={f}
          className={`md-tab ${filterActivo === f ? 'md-tab--active' : ''}`}
          onClick={() => setFilterActivo(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  </section>
);

export default MenuFilters;
