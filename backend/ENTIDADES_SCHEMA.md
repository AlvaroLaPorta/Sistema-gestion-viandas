# Esquema de Base de Datos - Sequelize + SQLite

## Entidades

### 1. Usuario
Representa a quienes hacen pedidos o administran menús, cupos y entregas.

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| id | INTEGER | Sí | Identificador único (autoincrement) |
| nombre | STRING | Sí | Nombre visible del usuario |
| email | STRING | Sí | Credencial de acceso y dato de contacto (UNIQUE) |
| passwordHash | STRING | Sí | Contraseña almacenada de forma segura |
| rol | STRING | Sí | Define permisos (usuario, admin) |
| activo | BOOLEAN | Sí | Permite bloquear accesos sin borrar |

**Relaciones:**
- Un usuario puede crear muchos pedidos (1:N)
- Un usuario puede generar muchos registros de historial (1:N)

---

### 2. Menu
Representa las viandas disponibles por fecha y cupo.

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| id | INTEGER | Sí | Identificador único (autoincrement) |
| nombre | STRING | Sí | Nombre comercial o descriptivo |
| descripcion | STRING | Sí | Detalle visible para el usuario |
| fecha | DATE | Sí | Día para el que el menú está disponible |
| tipo | STRING | Sí | Clasificación (clasico, vegetariano, vegano, sin_tacc) |
| precio | FLOAT | Sí | Precio unitario para calcular total |
| cupoDiario | INTEGER | Sí | Cantidad máxima de unidades disponibles |
| activo | BOOLEAN | Sí | Indica si el menú acepta pedidos |

**Relaciones:**
- Un menú puede tener muchos pedidos (1:N)

---

### 3. Pedido
Representa la solicitud concreta de una o más viandas.

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| id | INTEGER | Sí | Identificador único (autoincrement) |
| menuId | INTEGER | Sí | Menú solicitado (FK → Menu) |
| usuarioId | INTEGER | Sí | Usuario que realiza el pedido (FK → Usuario) |
| fecha | DATE | Sí | Fecha de entrega o retiro |
| cantidad | INTEGER | Sí | Cantidad de viandas solicitadas |
| turnoEntrega | STRING | Sí | Momento de entrega (almuerzo, cena) |
| puntoRetiroODireccion | STRING | Sí | Lugar donde se retira o entrega (Campus, Av. Siempre Viva 123) |
| total | FLOAT | Sí | Importe calculado en backend |
| estado | STRING | Sí | Estado del flujo (pendiente, confirmado, cancelado, entregado) |
| observaciones | STRING | No | Comentario adicional del usuario |

**Relaciones:**
- Pertenece a un Usuario (N:1)
- Pertenece a un Menú (N:1)
- Puede tener muchos registros de historial (1:N)

---

### 4. Historial (historial_pedidos)
Registra auditoría de cambios sobre pedidos.

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| id | INTEGER | Sí | Identificador único (autoincrement) |
| pedidoId | INTEGER | Sí | Pedido afectado (FK → Pedido) |
| usuarioId | INTEGER | Sí | Usuario que realizó la acción (FK → Usuario) |
| accion | STRING | Sí | Operación realizada (Creación, edicion, confirmacion, cancelacion, entrega) |
| fechaHora | DATETIME | Sí | Momento exacto de la acción |
| valorAnterior | JSON | No | Datos relevantes antes del cambio |
| valorNuevo | JSON | No | Datos relevantes después del cambio |

**Relaciones:**
- Pertenece a un Pedido (N:1)
- Pertenece a un Usuario (N:1)

---

## Configuración

- **ORM:** Sequelize
- **Base de Datos:** SQLite3
- **Ubicación de archivo:** `backend/data/db.sqlite`
- **Inicialización automática:** En `src/index.js` con `sequelize.sync()`

## Scripts Útiles

```bash
# Inicializar base de datos
node backend/src/scripts/init-db.js

# Ejecutar seed (datos de prueba)
node backend/src/scripts/seed.js
```

## Notas Implementación

- Los timestamps (createdAt, updatedAt) fueron removidos para cumplir estrictamente con las especificaciones
- Los IDs son autoincrement por defecto en Sequelize/SQLite
- Las claves foráneas se manejan automáticamente a través de las relaciones definidas en `models/index.js`
- La tabla `historial_pedidos` usa JSON para almacenar valores anteriores y nuevos (compatible con SQLite 3.38+)
