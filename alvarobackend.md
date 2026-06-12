# Informe de Cambios Backend - Funcionalidades Faltantes

**Autor:** Álvaro  
**Fecha:** Junio 2026  
**Objetivo:** Documentar funcionalidades críticas faltantes en el backend y proporcionar guía de implementación

---

## 📋 Resumen Ejecutivo

El backend actual implementa las funcionalidades básicas de autenticación, creación de pedidos y gestión de menús. Sin embargo, faltan cuatro funcionalidades críticas que mejoran la robustez, seguridad y funcionalidad de la aplicación:

1. **CRUD completo de menús para administradores** ✅ IMPLEMENTADO
2. **Validación de fechas entre pedidos y menús** ✅ IMPLEMENTADO
3. **Paginación en endpoints GET** ✅ IMPLEMENTADO
4. **Middleware automático de historial de cambios** ✅ IMPLEMENTADO

---

## ✅ Estado Actual del Backend

### Rutas Implementadas

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| POST | `/api/auth/login` | Login de usuario | - |
| POST | `/api/auth/register` | Registro de usuario | - |
| GET | `/api/menus` | Listar menús (paginado) | usuario/admin |
| GET | `/api/menus/:id` | Obtener menú específico | usuario/admin |
| POST | `/api/menus` | Crear menú | admin |
| PUT | `/api/menus/:id` | Editar menú completo | admin ✅ NUEVO |
| PATCH | `/api/menus/:id` | Editar menú parcial | admin ✅ NUEVO |
| DELETE | `/api/menus/:id` | Desactivar menú (soft delete) | admin ✅ NUEVO |
| GET | `/api/pedidos` | Listar pedidos propios (admin ve todos, paginado) | usuario/admin |
| GET | `/api/pedidos/:id` | Obtener pedido específico | usuario/admin |
| POST | `/api/pedidos` | Crear pedido (con validación de fecha) | usuario/admin |
| PATCH | `/api/pedidos/:id/estado` | Cambiar estado de pedido | admin |

### Modelos Disponibles

- **Usuario**: id, email, password, nombre, rol, createdAt, updatedAt
- **Menu**: id, nombre, descripcion, precio, cupoDiario, fecha, activo, createdAt, updatedAt
- **Pedido**: id, usuarioId, menuId, cantidad, total, estado, fecha, createdAt, updatedAt
- **Historial**: id, pedidoId, usuarioId, accion, detalle, fechaCambio, createdAt

### Middleware Disponible

- **auth.middleware.js**: Extrae y valida JWT
- **role.middleware.js**: Valida rol requerido (usuario/admin)
- **error.middleware.js**: Manejo centralizado de errores
- **historialAuto.middleware.js**: Hooks de Sequelize para auditoría automática ✅ NUEVO

---

## 🚀 FUNCIONALIDADES IMPLEMENTADAS

### 1. ✅ Endpoints de Gestión de Menús (Admin) - CRUD Completo

**Estado:** COMPLETADO el 12/06/2026

**Cambios realizados:**

**`menu.service.js`:**
```javascript
const actualizarMenu = async (id, data) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menú no encontrado', 404);
  
  // No permitir cambiar fecha si hay pedidos asociados
  if (data.fecha && data.fecha !== menu.fecha) {
    const pedidosExistentes = await pedidoRepository.findAll({ menuId: id });
    if (pedidosExistentes.length > 0) {
      throw new AppError('No se puede cambiar la fecha de un menú con pedidos existentes', 409);
    }
  }
  
  return menuRepository.update(id, data);
};

const desactivarMenu = async (id) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menú no encontrado', 404);
  return menuRepository.update(id, { activo: false });
};
```

**`menu.controller.js`:** Se agregaron handlers `actualizarMenu` y `desactivarMenu`.

**`menu.routes.js`:**
```javascript
router.put('/:id',    extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.patch('/:id',  extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.delete('/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.desactivarMenu));
```

> **Nota de diseño:** `DELETE` implementa soft-delete (pone `activo: false`), no elimina el registro de la base de datos para preservar integridad referencial con los pedidos existentes.

---

### 2. ✅ Validación de Fechas en Pedidos

**Estado:** COMPLETADO el 12/06/2026

**Cambios en `pedido.service.js` - Método `crearPedido`:**

```javascript
// Validación de fecha del menú
const hoy = new Date();
hoy.setHours(0, 0, 0, 0);
const fechaMenu = new Date(menu.fecha + 'T00:00:00');
fechaMenu.setHours(0, 0, 0, 0);

if (fechaMenu < hoy) {
  throw new AppError('No se pueden crear pedidos para menús con fecha pasada', 400);
}

// Hora límite: 12:00 del día anterior al menú
const fechaLimite = new Date(fechaMenu);
fechaLimite.setDate(fechaLimite.getDate() - 1);
fechaLimite.setHours(12, 0, 0, 0);

if (new Date() > fechaLimite) {
  throw new AppError('El plazo para pedir este menú ha vencido (límite: 12:00 del día anterior)', 400);
}
```

**Comportamiento:**
- ❌ Rechaza pedidos para menús con fecha pasada → HTTP 400
- ❌ Rechaza pedidos si ya pasaron las 12:00 del día anterior → HTTP 400
- ✅ La `fecha` del pedido se asigna automáticamente desde el menú
- ✅ El detalle del historial incluye la fecha del menú

---

### 3. ✅ Paginación en Endpoints GET

**Estado:** COMPLETADO el 12/06/2026

**Parámetros soportados:**
- `limit` (default: 10, máximo: 100)
- `offset` (default: 0)

**Formato de respuesta:**
```json
{
  "data": [...],
  "total": 42,
  "limit": 10,
  "offset": 0,
  "hasMore": true
}
```

**Archivos modificados:**

`pedido.repository.js` — usa `findAndCountAll` con `limit` y `offset`:
```javascript
const findAll = (filters = {}) => {
  const { limit, offset, ...rest } = filters;
  // ... where filters ...
  const validLimit  = Math.min(parseInt(limit)  || 10, 100);
  const validOffset = Math.max(parseInt(offset) || 0,  0);
  return Pedido.findAndCountAll({ where, include, order, limit: validLimit, offset: validOffset });
};
```

`pedido.controller.js` — formatea la respuesta paginada.

`menu.controller.js` — compatible con respuesta paginada (detecta si hay `rows`).

**Frontend actualizado:** `ListadoPage.jsx` y `MenusDashboard.jsx` manejan ambos formatos (array directo o paginado) para mantener compatibilidad.

**Ejemplos de uso:**
```
GET /api/menus?limit=20&offset=0
GET /api/pedidos?limit=15&offset=15
GET /api/pedidos?limit=10&offset=0&estado=pendiente
```

---

### 4. ✅ Middleware de Registro de Historial Automático

**Estado:** COMPLETADO el 12/06/2026

**Nuevo archivo: `backend/src/middleware/historialAuto.middleware.js`**

Implementa Sequelize hooks que registran automáticamente:

| Hook | Modelo | Acción registrada |
|------|--------|------------------|
| `afterUpdate` | Pedido | `CAMBIO_ESTADO` cuando cambia el campo `estado` |
| `beforeDestroy` | Pedido | `CANCELACION` cuando se elimina un pedido |
| `afterUpdate` | Menu | `CAMBIO_MENU` cuando cambia `activo`, `cupoDiario` o `precio` (opt-in) |

**Inicialización en `app.js`:**
```javascript
const { setupHistorialHooks } = require('./middleware/historialAuto.middleware');
// ...
setupHistorialHooks(); // Registra los hooks al iniciar
```

**Ventajas:**
- ✅ Auditoría automática sin código manual en cada servicio
- ✅ Imposible olvidar registrar un cambio de estado
- ✅ Separa lógica de negocio de auditoría
- ✅ Escalable a más modelos en el futuro

---

## 📊 Resumen de Cambios Realizados

| Funcionalidad | Archivos Modificados | Estado |
|---------------|----------------------|--------|
| CRUD Menús | menu.controller.js, menu.service.js, menu.routes.js | ✅ LISTO |
| Validación Fechas | pedido.service.js | ✅ LISTO |
| Paginación | pedido.repository.js, pedido.controller.js, menu.controller.js | ✅ LISTO |
| Historial Automático | historialAuto.middleware.js (nuevo), app.js | ✅ LISTO |
| Frontend adaptado | ListadoPage.jsx, MenusDashboard.jsx | ✅ LISTO |

---

## 🧪 Tests agregados (`tests/viandas.test.js`)

Se extendió la suite existente con nuevos tests para cubrir las funcionalidades implementadas:

### Nuevas suites agregadas:

| Suite | Tests | Cobertura |
|-------|-------|-----------|
| CRUD de Menús | 7 | Crear, editar, patch, validar fecha con pedidos, desactivar, permisos, 404 |
| Validación de Fechas | 2 | Menú pasado → 400, mensaje de error correcto |
| Paginación | 4 | Estructura data/total/hasMore, limit, offset vacío, menús |
| Historial automático | 2 | CAMBIO_ESTADO en BD, CREACION en BD |
| Listado de Pedidos | +1 | Filtro por estado |
| Cambio de Estado | +2 | Confirmado, cancelado |

### Tests previos actualizados:
- `extractPedidos()` / `extractMenus()` helpers para manejar respuesta paginada o array directo
- Datos de prueba ahora usan **fecha futura** (siempre 5 días adelante) para pasar la validación de fecha
- `menuPasado` agregado a `testData` para tests de validación de fecha

### Ejecutar tests:
```bash
cd backend
npm test
```

---

## 📝 Notas Finales

- Todos los cambios mantienen **compatibilidad hacia atrás** — el frontend detecta si la respuesta es array o paginada
- El soft-delete en menús preserva la integridad referencial con pedidos existentes
- Los hooks de historial no bloquean la operación principal si fallan (try/catch interno con log)
- La hora límite de pedido (12:00 del día anterior) es configurable modificando `historialAuto.middleware.js`
