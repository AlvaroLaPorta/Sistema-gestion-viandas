import React from 'react';

/**
 * Bloque skeleton animado reutilizable.
 *
 * Props:
 *  - width  : string CSS  (default '100%')
 *  - height : string CSS  (default '16px')
 *  - radius : string CSS  (default '6px')
 *  - style  : objeto extra para el elemento
 */
export const SkeletonBlock = ({ width = '100%', height = '16px', radius = '6px', style = {} }) => (
  <span
    className="sk-block"
    aria-hidden="true"
    style={{ width, height, borderRadius: radius, display: 'block', ...style }}
  />
);

/**
 * Fila de skeleton para tablas.
 * Renderiza `cols` bloques de ancho variable.
 */
export const SkeletonTableRow = ({ cols = 7 }) => (
  <tr className="sk-table-row" aria-hidden="true">
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i}>
        <SkeletonBlock
          width={i === 0 ? '28px' : i === cols - 1 ? '36px' : `${55 + Math.sin(i * 2.4) * 25}%`}
          height="14px"
        />
      </td>
    ))}
  </tr>
);

/**
 * Skeleton completo de la tabla de pedidos.
 */
export const SkeletonTabla = ({ filas = 6, cols = 8 }) => (
  <table className="sk-table" aria-busy="true" aria-label="Cargando pedidos…">
    <thead>
      <tr>
        {Array.from({ length: cols }).map((_, i) => (
          <th key={i}>
            <SkeletonBlock width={i === cols - 1 ? '0' : '60%'} height="11px" />
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {Array.from({ length: filas }).map((_, i) => (
        <SkeletonTableRow key={i} cols={cols} />
      ))}
    </tbody>
  </table>
);

/**
 * Skeleton de la tarjeta de detalle del pedido.
 */
export const SkeletonDetalle = () => (
  <div className="sk-detalle" aria-busy="true" aria-label="Cargando detalle…">
    {/* Título */}
    <SkeletonBlock width="180px" height="28px" radius="8px" style={{ marginBottom: '24px' }} />

    {/* Pares dt/dd */}
    <div className="sk-dl">
      {Array.from({ length: 7 }).map((_, i) => (
        <React.Fragment key={i}>
          <SkeletonBlock width="110px" height="14px" />
          <SkeletonBlock width={`${50 + (i % 3) * 20}%`} height="14px" />
        </React.Fragment>
      ))}
    </div>

    {/* Botones de estado (admin) */}
    <div className="sk-actions">
      <SkeletonBlock width="100px" height="38px" radius="6px" />
      <SkeletonBlock width="100px" height="38px" radius="6px" />
      <SkeletonBlock width="100px" height="38px" radius="6px" />
    </div>
  </div>
);

/**
 * Skeleton de la sección de historial.
 */
export const SkeletonHistorial = ({ items = 3 }) => (
  <div className="sk-historial" aria-busy="true" aria-label="Cargando historial…">
    {/* Título */}
    <SkeletonBlock width="200px" height="20px" radius="6px" style={{ marginBottom: '20px' }} />

    <div className="sk-timeline">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="sk-timeline-item">
          <span className="sk-dot" aria-hidden="true" />
          <div className="sk-timeline-body">
            <div className="sk-timeline-header">
              <SkeletonBlock width="15px" height="15px" radius="4px" />
              <SkeletonBlock width="90px" height="13px" radius="4px" />
              <SkeletonBlock width="120px" height="11px" radius="4px" style={{ marginLeft: 'auto' }} />
            </div>
            <SkeletonBlock width={`${70 + i * 8}%`} height="13px" radius="4px" style={{ marginTop: '8px' }} />
            <SkeletonBlock width="140px" height="11px" radius="4px" style={{ marginTop: '6px' }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Skeleton del panel "Nuevo pedido" (usuario).
 */
export const SkeletonNuevoPedido = () => (
  <div className="sk-panel" aria-busy="true">
    <SkeletonBlock width="140px" height="20px" radius="6px" style={{ marginBottom: '16px' }} />
    <div className="sk-inline-form">
      <SkeletonBlock height="40px" radius="6px" />
      <SkeletonBlock width="100px" height="40px" radius="6px" />
      <SkeletonBlock width="80px" height="40px" radius="6px" />
    </div>
  </div>
);
