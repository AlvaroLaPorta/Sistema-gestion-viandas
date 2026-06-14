import React, { useState } from 'react';
import { IconClose } from './Icons/MenuIcons';
import { createMenu, updateMenu } from '../services/menus.service';

const EMPTY_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  fecha: '',
  cupoDiario: '',
  activo: true,
};

const MenuModal = ({ menu, onClose, onSaved }) => {
  const isEditing = Boolean(menu?.id);
  const [form, setForm] = useState(
    menu
      ? {
          nombre: menu.nombre ?? '',
          descripcion: menu.descripcion ?? '',
          precio: menu.precio ?? '',
          fecha: menu.fecha ?? '',
          cupoDiario: menu.cupoDiario ?? '',
          activo: menu.activo ?? true,
        }
      : EMPTY_FORM
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return; }
    if (!form.precio || Number(form.precio) <= 0) { setError('El precio debe ser mayor a 0'); return; }
    if (!form.fecha) { setError('La fecha es obligatoria'); return; }
    if (!form.cupoDiario || Number(form.cupoDiario) <= 0) { setError('El cupo debe ser mayor a 0'); return; }

    setSaving(true);
    try {
      const payload = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
        fecha: form.fecha,
        cupoDiario: Number(form.cupoDiario),
        activo: form.activo,
      };
      if (isEditing) {
        await updateMenu(menu.id, payload);
      } else {
        await createMenu(payload);
      }
      onSaved(isEditing ? 'Menú actualizado correctamente' : 'Menú creado correctamente');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el menú');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="md-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="md-modal" role="dialog" aria-modal="true">
        <div className="md-modal__header">
          <h2>{isEditing ? 'Editar menú' : 'Nuevo menú'}</h2>
          <button className="md-icon-btn" onClick={onClose} aria-label="Cerrar">
            <IconClose />
          </button>
        </div>

        <form className="md-modal__body" onSubmit={handleSubmit} noValidate>
          {error && <p className="md-field-error">{error}</p>}

          <div className="md-field-group md-field-group--2col">
            <label className="md-label">
              Nombre del menú *
              <input
                className="md-input"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: Milanesa con papas"
                autoFocus
              />
            </label>
            <label className="md-label">
              Precio ($) *
              <input
                className="md-input"
                name="precio"
                type="number"
                min="0.01"
                step="0.01"
                value={form.precio}
                onChange={handleChange}
                placeholder="0.00"
              />
            </label>
          </div>

          <label className="md-label">
            Descripción
            <textarea
              className="md-input md-textarea"
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Ingredientes, opciones, alérgenos..."
              rows={3}
            />
          </label>

          <div className="md-field-group md-field-group--2col">
            <label className="md-label">
              Fecha *
              <input
                className="md-input"
                name="fecha"
                type="date"
                value={form.fecha}
                onChange={handleChange}
              />
            </label>
            <label className="md-label">
              Cupo diario *
              <input
                className="md-input"
                name="cupoDiario"
                type="number"
                min="1"
                value={form.cupoDiario}
                onChange={handleChange}
                placeholder="50"
              />
            </label>
          </div>

          {isEditing && (
            <label className="md-label md-label--row">
              <input
                className="md-checkbox"
                name="activo"
                type="checkbox"
                checked={form.activo}
                onChange={handleChange}
              />
              Menú activo (visible para los usuarios)
            </label>
          )}

          <div className="md-modal__actions">
            <button type="button" className="md-btn md-btn--ghost" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="md-btn md-btn--primary" disabled={saving}>
              {saving ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Crear menú'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MenuModal;
