import React from 'react';

const Pagination = ({ page, totalPages, setFilter }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination" style={{ display: 'flex', gap: '8px', padding: '16px', justifyContent: 'center' }}>
      <button 
        className="secondary" 
        disabled={page <= 1}
        onClick={() => setFilter('page', page - 1)}
      >
        Anterior
      </button>
      <span style={{ alignSelf: 'center' }}>Página {page} de {totalPages}</span>
      <button 
        className="secondary" 
        disabled={page >= totalPages}
        onClick={() => setFilter('page', page + 1)}
      >
        Siguiente
      </button>
    </div>
  );
};

export default Pagination;
