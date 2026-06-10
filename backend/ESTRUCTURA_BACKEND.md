# Backend - Estructura del Proyecto

## Directorios

### `/data/`
Persistencia de datos física (SQLite).
- `db.sqlite` - Archivo de base de datos SQLite (generado automáticamente)

### `/src/models/`
Definiciones de entidades con Sequelize.
- `Usuario.js` - Modelo de usuarios (id, nombre, email, passwordHash, rol, activo)
- `Menu.js` - Modelo de menús disponibles (id, nombre, descripcion, fecha, tipo, precio, cupoDiario, activo)
- `Pedido.js` - Modelo de pedidos (id, menuId, usuarioId, fecha, cantidad, turnoEntrega, puntoRetiroODireccion, total, estado, observaciones)
- `Historial.js` - Modelo de auditoría (id, pedidoId, usuarioId, accion, fechaHora, valorAnterior, valorNuevo)
- `index.js` - Exporta todos los modelos y define las relaciones

### `/src/repositories/`
Capa de acceso a datos (Data Access Layer).
- `PedidoRepository.js` - Métodos para consultar/crear/actualizar/eliminar Pedidos
- Patrón: Métodos como `findAll()`, `findById(id)`, `create(data)`, `update(id, data)`

### `/src/services/`
Reglas de negocio y lógica de aplicación.
- `cuposService.js` - Cálculo de cupos disponibles vs ocupados
- `totalesService.js` - Cálculo de totales de pedidos
- `exampleService.js` - Ejemplo base (puede eliminarse)
- `index.js` - Exporta todos los servicios

### `/src/controllers/`
Manejo de peticiones HTTP y respuestas.
- `pedidosController.js` - Controladores para operaciones de pedidos (listarPedidos, crearPedido, resumenPedidos)
- `index.js` - Exporta todos los controladores

### `/src/middlewares/`
Middlewares de Express.
- `auth.js` - Validación de JWT en Authorization header
- `errorHandler.js` - Manejador global de errores
- `roles.js` - Control de roles (requireRole('admin', 'usuario'))

### `/src/routes/`
Definición de endpoints.
- `pedidos.routes.js` - Rutas de pedidos:
  - GET `/pedidos` - Listar pedidos (requiere auth)
  - POST `/pedidos` - Crear pedido (requiere auth + admin)
  - GET `/pedidos/resumen` - Resumen de cupos
- `index.js` - Agrupa todas las rutas

### `/src/scripts/`
Scripts de utilidad.
- `init-db.js` - Inicializa/sincroniza la base de datos (`npm run init-db`)
- `seed.js` - Carga datos iniciales de prueba (`npm run seed`)

### `/tests/`
Pruebas automatizadas.
- `app.test.js` - Tests con Jest y Supertest

## Configuración

### Archivo principal
- `src/index.js` - Punto de entrada, inicializa Sequelize y el servidor Express
- `src/app.js` - Configuración de Express (middlewares, rutas)
- `src/db.js` - Configuración de Sequelize (SQLite)

### Variables de entorno (`.env`)
```
PORT=3000
SQLITE_STORAGE=./data/db.sqlite
```

## Flujo de una Petición

1. **Ruta** (`routes/pedidos.routes.js`) - Define el endpoint
2. **Middleware** (`middlewares/auth.js`, `roles.js`) - Valida token y roles
3. **Controlador** (`controllers/pedidosController.js`) - Procesa la lógica HTTP
4. **Servicio** (`services/*`) - Aplica reglas de negocio
5. **Repositorio** (`repositories/PedidoRepository.js`) - Accede a datos
6. **Modelo** (`models/Pedido.js`) - Define estructura en BD

## Uso

```bash
# Instalar dependencias
npm install

# Inicializar BD
npm run init-db

# Cargar datos de prueba
npm run seed

# Iniciar desarrollo
npm run dev

# Iniciar producción
npm start

# Ejecutar tests
npm test
```
