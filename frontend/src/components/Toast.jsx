import React, { useEffect } from 'react';
import { IconClose } from './Icons/MenuIcons';

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  return (
    <div className={`md-toast md-toast--${toast.type}`}>
      <span>{toast.message}</span>
      <button className="md-toast__close" onClick={onClose} aria-label="Cerrar">
        <IconClose />
      </button>
    </div>
  );
};

export default Toast;
