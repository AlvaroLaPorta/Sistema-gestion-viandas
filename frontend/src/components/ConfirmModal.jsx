import React from 'react';
import { IconClose } from './Icons/MenuIcons';

const ConfirmModal = ({ menu, onClose, onConfirm }) => (
  <div className="md-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="md-modal md-modal--sm" role="dialog" aria-modal="true">
      <div className="md-modal__header">
        <h2>Eliminar menú</h2>
        <button className="md-icon-btn" onClick={onClose} aria-label="Cerrar"><IconClose /></button>
      </div>
      <div className="md-modal__body">
        <p className="md-confirm-text">
          ¿Estás seguro de que querés eliminar <strong>"{menu?.nombre}"</strong>?
          <br />
          <span className="md-confirm-warning">Esta acción no se puede deshacer.</span>
        </p>
        <div className="md-modal__actions">
          <button className="md-btn md-btn--ghost" onClick={onClose}>Cancelar</button>
          <button className="md-btn md-btn--danger" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  </div>
);

export default ConfirmModal;
