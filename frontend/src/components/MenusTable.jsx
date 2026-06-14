import React from 'react';
import { IconEdit, IconCopy, IconToggle, IconTrash, IconPlus } from './Icons/MenuIcons';

const MenusTable = ({ loading, filtered, search, onEdit, onCopy, onToggle, onDelete, onNew }) => {
  if (loading) {
    return (
      <div className="md-skeleton-list">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="md-skeleton-row" />
        ))}
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="md-empty">
        <span className="md-empty__icon">🍽️</span>
        <p>{search ? 'No se encontraron menús con ese nombre.' : 'No hay menús cargados todavía.'}</p>
        {!search && (
          <button className="md-btn md-btn--primary" onClick={onNew}>
            <IconPlus /> Crear primer menú
          </button>
        )}
      </div>
    );
  }

  return (
    <table className="md-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Fecha</th>
          <th>Precio</th>
          <th>Cupo</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((menu) => (
          <tr key={menu.id} className={!menu.activo ? 'md-row--inactive' : ''}>
            <td className="md-cell--name">{menu.nombre}</td>
            <td className="md-cell--desc">{menu.descripcion || <em className="md-muted">—</em>}</td>
            <td>
              <span className="md-date-badge">
                {menu.fecha
                  ? new Date(menu.fecha + 'T00:00:00').toLocaleDateString('es-AR', {
                      day: '2-digit', month: 'short', year: 'numeric',
                    })
                  : '—'}
              </span>
            </td>
            <td className="md-cell--price">${Number(menu.precio || 0).toFixed(2)}</td>
            <td>
              <span className="md-cupo-badge">{menu.cupoDiario ?? '—'}</span>
            </td>
            <td>
              <span className={`md-status-badge ${menu.activo ? 'md-status-badge--active' : 'md-status-badge--inactive'}`}>
                {menu.activo ? 'Activo' : 'Inactivo'}
              </span>
            </td>
            <td>
              <div className="md-actions">
                <button
                  className="md-action-btn md-action-btn--edit"
                  title="Editar"
                  onClick={() => onEdit(menu)}
                  id={`btn-editar-${menu.id}`}
                >
                  <IconEdit />
                </button>
                <button
                  className="md-action-btn md-action-btn--copy"
                  title="Duplicar"
                  onClick={() => onCopy(menu)}
                  id={`btn-duplicar-${menu.id}`}
                >
                  <IconCopy />
                </button>
                <button
                  className={`md-action-btn ${menu.activo ? 'md-action-btn--warn' : 'md-action-btn--ok'}`}
                  title={menu.activo ? 'Desactivar' : 'Activar'}
                  onClick={() => onToggle(menu)}
                  id={`btn-toggle-${menu.id}`}
                >
                  <IconToggle activo={menu.activo} />
                </button>
                <button
                  className="md-action-btn md-action-btn--danger"
                  title="Eliminar"
                  onClick={() => onDelete(menu)}
                  id={`btn-eliminar-${menu.id}`}
                >
                  <IconTrash />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MenusTable;
