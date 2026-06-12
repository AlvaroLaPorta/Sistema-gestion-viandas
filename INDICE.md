# 📑 Índice de Archivos - TP Integrador

Referencia completa de todos los archivos del proyecto.

---

## 📘 Documentación Principal

| Archivo | Propósito |
|---------|-----------|
| [README.md](./README.md) | Descripción general del proyecto |
| [SETUP.md](./SETUP.md) | Guía paso a paso para ejecutar el proyecto |
| [ESTRUCTURA_COMPLETA.md](./ESTRUCTURA_COMPLETA.md) | Visión general de la arquitectura |
| [ARQUITECTURA.md](./ARQUITECTURA.md) | Diagramas y flujos detallados |
| [INDICE.md](./INDICE.md) | Este archivo |
| [backend/ENTIDADES_SCHEMA.md](./backend/ENTIDADES_SCHEMA.md) | Esquema de BD y entidades |
| [backend/ESTRUCTURA_BACKEND.md](./backend/ESTRUCTURA_BACKEND.md) | Detalles del backend |
| [frontend/ESTRUCTURA_FRONTEND.md](./frontend/ESTRUCTURA_FRONTEND.md) | Detalles del frontend |

---

## 🔧 Backend - Configuración

| Archivo | Propósito |
|---------|-----------|
| `backend/package.json` | Dependencias y scripts npm |
| `backend/.env.example` | Plantilla de variables de entorno |
| `backend/.env` | Variables de entorno (crear manualmente) |
| `backend/src/index.js` | Punto de entrada del servidor |
| `backend/src/app.js` | Configuración de Express |
| `backend/src/db.js` | Configuración de Sequelize + SQLite |

**Scripts disponibles:**
```bash
npm start          # Producción
npm run dev        # Desarrollo
npm test           # Tests
npm run init-db    # Sincronizar BD
npm run seed       # Cargar datos de prueba
```

---

## 🗄️ Backend - Modelos (Entidades)

| Archivo | Entidad | Propósito |
|---------|---------|-----------|
| `backend/src/models/Usuario.js` | Usuario | Define estructura de usuarios |
| `backend/src/models/Menu.js` | Menu | Define estructura de menús |
| `backend/src/models/Pedido.js` | Pedido | Define estructura de pedidos |
| `backend/src/models/Historial.js` | Historial | Define estructura de auditoría |
| `backend/src/models/index.js` | N/A | Exporta modelos y define relaciones |

**Campos de cada modelo:**
- **Usuario:** id, nombre, email, passwordHash, rol, activo
- **Menu:** id, nombre, descripcion, fecha, tipo, precio, cupoDiario, activo
- **Pedido:** id, menuId, usuarioId, fecha, cantidad, turnoEntrega, puntoRetiroODireccion, total, estado, observaciones
- **Historial:** id, pedidoId, usuarioId, accion, fechaHora, valorAnterior, valorNuevo

---

## 📚 Backend - Capas

### Repositorio (Data Access Layer)

| Archivo | Propósito |
|---------|-----------|
| `backend/src/repositories/PedidoRepository.js` | Acceso a datos de Pedidos |

**Métodos:** `findAll()`, `findById(id)`, `create(data)`, `update(id, data)`

### Servicios (Reglas de Negocio)

| Archivo | Propósito |
|---------|-----------|
| `backend/src/services/cuposService.js` | Cálculo de cupos disponibles |
| `backend/src/services/totalesService.js` | Cálculo de totales de pedidos |
| `backend/src/services/exampleService.js` | Ejemplo (puede eliminarse) |
| `backend/src/services/index.js` | Exporta todos los servicios |

**Funciones principales:**
- `calcularCuposDiarios({cuposDisponibles, pedidosConfirmados, pedidosPendientes})`
- `calcularTotalPedido(cantidad, precioUnitario)`

### Controladores (HTTP Handlers)

| Archivo | Propósito |
|---------|-----------|
| `backend/src/controllers/pedidosController.js` | Manejo de peticiones de Pedidos |
| `backend/src/controllers/index.js` | Exporta todos los controladores |

**Funciones:** `listarPedidos()`, `crearPedido()`, `resumenPedidos()`

### Middlewares

| Archivo | Propósito |
|---------|-----------|
| `backend/src/middlewares/auth.js` | Valida JWT en Authorization header |
| `backend/src/middlewares/errorHandler.js` | Manejo global de errores |
| `backend/src/middlewares/roles.js` | Control de roles de usuario |

**Uso:**
```javascript
router.get('/pedidos', authJwt, requireRole('admin', 'usuario'), controller);
```

### Rutas (Endpoints)

| Archivo | Propósito |
|---------|-----------|
| `backend/src/routes/pedidos.routes.js` | Rutas de Pedidos |
| `backend/src/routes/index.js` | Agrupa todas las rutas |

**Endpoints:**
- `GET /api/pedidos` - Listar pedidos
- `POST /api/pedidos` - Crear pedido
- `GET /api/pedidos/resumen` - Resumen de cupos

---

## 🧪 Backend - Testing & Utilidad

| Archivo | Propósito |
|---------|-----------|
| `backend/tests/app.test.js` | Tests con Jest + Supertest |
| `backend/src/scripts/init-db.js` | Inicializa/sincroniza la BD |
| `backend/src/scripts/seed.js` | Carga datos de prueba |
| `backend/data/.gitkeep` | Marca directorio de BD |
| `backend/data/db.sqlite` | Archivo de BD SQLite (generado) |

---

## ⚛️ Frontend - Configuración

| Archivo | Propósito |
|---------|-----------|
| `frontend/package.json` | Dependencias y scripts npm |
| `frontend/.env.example` | Plantilla de variables de entorno |
| `frontend/.env` | Variables de entorno (crear manualmente) |
| `frontend/vite.config.js` | Configuración de Vite |
| `frontend/index.html` | HTML base |
| `frontend/src/main.jsx` | Punto de entrada React |
| `frontend/src/App.jsx` | Raíz de la app (definición de rutas) |
| `frontend/src/styles.css` | Estilos globales |

**Scripts disponibles:**
```bash
npm run dev         # Desarrollo
npm run build       # Build producción
npm run preview     # Preview del build
```

---

## 🎨 Frontend - Componentes

### Autenticación

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/components/auth/AuthContext.jsx` | Proveedor de contexto de sesión |

**Funcionalidad:**
- Gestiona token JWT
- Proporciona `token`, `isAuthenticated`, `login()`, `logout()`
- Persiste token en localStorage

### Componentes Comunes

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/components/common/Navbar.jsx` | Barra de navegación |
| `frontend/src/components/common/ProtectedRoute.jsx` | Protege rutas autenticadas |

### Componentes de Dominio

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/components/pedidos/PedidoTable.jsx` | Tabla de pedidos |
| `frontend/src/components/pedidos/Filtros.jsx` | Filtros de búsqueda |

### Otros Componentes

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/components/Boton.jsx` | Componente botón reutilizable |
| `frontend/src/components/Formulario.jsx` | Componente formulario reutilizable |
| `frontend/src/components/TablaPedidos.jsx` | Variante de tabla |

---

## 📄 Frontend - Páginas (Vistas)

| Archivo | Ruta | Propósito |
|---------|------|-----------|
| `frontend/src/pages/LoginPage.jsx` | `/login` | Página de login (pública) |
| `frontend/src/pages/ListadoPage.jsx` | `/pedidos` | Listado de pedidos (protegida) |
| `frontend/src/pages/ListadoPedidos.jsx` | N/A | Variante de listado |
| `frontend/src/pages/DetallePage.jsx` | `/pedidos/:pedidoId` | Detalle de pedido (protegida) |
| `frontend/src/pages/Resumen.jsx` | N/A | Resumen de cupos |
| `frontend/src/pages/Login.jsx` | N/A | Variante de login |

---

## 🔗 Frontend - Servicios

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/services/auth.service.js` | Gestión de token en localStorage |
| `frontend/src/services/api.service.js` | Cliente HTTP Axios + interceptor de token |
| `frontend/src/services/pedidosService.js` | Funciones para llamar API de Pedidos |
| `frontend/src/services/api.js` | Versión anterior (puede eliminarse) |

**Funciones principales:**
- `getToken()` / `saveToken()` / `clearToken()`
- `api.get()`, `api.post()`, etc. (Axios)
- `listarPedidos()`, `crearPedido()`, `obtenerPedido()`, etc.

---

## 🪝 Frontend - Hooks

| Archivo | Propósito |
|---------|-----------|
| `frontend/src/hooks/useAuth.js` | Hook para acceder a AuthContext |

**Uso:**
```javascript
const { token, isAuthenticated, login, logout } = useAuth();
```

---

## 📁 Estructura de Directorios

```
tp-integrador/
├── 📄 README.md
├── 📄 SETUP.md
├── 📄 ESTRUCTURA_COMPLETA.md
├── 📄 ARQUITECTURA.md
├── 📄 INDICE.md
├── 📄 .gitignore
│
├── backend/
│   ├── 📁 data/                    ← BD SQLite (generada)
│   ├── 📁 src/
│   │   ├── 📁 models/              ← Entidades Sequelize
│   │   ├── 📁 repositories/        ← Data Access
│   │   ├── 📁 services/            ← Reglas de negocio
│   │   ├── 📁 controllers/         ← HTTP handlers
│   │   ├── 📁 middlewares/         ← Auth, errors
│   │   ├── 📁 routes/              ← Endpoints
│   │   ├── 📁 scripts/             ← Seeders
│   │   ├── 📁 tests/               ← Tests
│   │   ├── app.js
│   │   ├── db.js
│   │   └── index.js
│   ├── package.json
│   ├── .env.example
│   ├── ENTIDADES_SCHEMA.md
│   ├── ESTRUCTURA_BACKEND.md
│   └── README.md
│
├── frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 auth/
│   │   │   ├── 📁 common/
│   │   │   └── 📁 pedidos/
│   │   ├── 📁 pages/
│   │   ├── 📁 services/
│   │   ├── 📁 hooks/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── 📁 public/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env.example
│   ├── ESTRUCTURA_FRONTEND.md
│   └── README.md
│
└── 📄 .gitignore
```

---

## 🔗 Mapa de Relaciones entre Archivos

### Flujo de Petición

```
Route (pedidos.routes.js)
  ↓
Middleware (auth.js, roles.js)
  ↓
Controller (pedidosController.js)
  ↓
Service (cuposService.js, totalesService.js)
  ↓
Repository (PedidoRepository.js)
  ↓
Model (Pedido.js)
  ↓
Database (db.sqlite)
```

### Flujo de Autenticación (Frontend)

```
LoginPage.jsx
  ↓
auth.service.js (saveToken)
  ↓
AuthContext.jsx (login)
  ↓
useAuth.js (consumidor)
  ↓
ProtectedRoute.jsx (validador)
```

### Integración Frontend-Backend

```
Component (ListadoPage.jsx)
  ↓
Hook (useAuth.js)
  ↓
Service (api.service.js, pedidosService.js)
  ↓
Axios con interceptor (agrega token)
  ↓
Backend API (/api/pedidos)
```

---

## 🎯 Puntos de Entrada

| Tipo | Archivo | Cómo ejecutar |
|------|---------|---------------|
| **Backend** | `backend/src/index.js` | `npm run dev` en `backend/` |
| **Frontend** | `frontend/src/main.jsx` | `npm run dev` en `frontend/` |
| **Base de Datos** | `backend/data/db.sqlite` | Creada automáticamente |
| **Scripts** | `backend/src/scripts/*.js` | `npm run init-db` / `npm run seed` |

---

## 📋 Orden Recomendado de Lectura

1. [README.md](./README.md) - Visión general
2. [SETUP.md](./SETUP.md) - Cómo ejecutar
3. [ARQUITECTURA.md](./ARQUITECTURA.md) - Diagramas y flujos
4. [backend/ESTRUCTURA_BACKEND.md](./backend/ESTRUCTURA_BACKEND.md) - Detalles backend
5. [frontend/ESTRUCTURA_FRONTEND.md](./frontend/ESTRUCTURA_FRONTEND.md) - Detalles frontend
6. [backend/ENTIDADES_SCHEMA.md](./backend/ENTIDADES_SCHEMA.md) - Esquema BD

---

## 🔍 Cómo Buscar

**¿Dónde está...?**

| Pregunta | Respuesta |
|----------|-----------|
| ¿Cómo crear un pedido? | `backend/src/controllers/pedidosController.js` |
| ¿Cuáles son los campos del Usuario? | `backend/ENTIDADES_SCHEMA.md` o `backend/src/models/Usuario.js` |
| ¿Cómo renderizar la tabla de pedidos? | `frontend/src/components/pedidos/PedidoTable.jsx` |
| ¿Dónde valido roles? | `backend/src/middlewares/roles.js` |
| ¿Dónde se guarda el token? | `frontend/src/services/auth.service.js` |
| ¿Cómo usar autenticación? | `frontend/src/hooks/useAuth.js` |
| ¿Cuál es la ruta del login? | `frontend/src/App.jsx` → `/login` |
| ¿Dónde se envían peticiones HTTP? | `frontend/src/services/api.service.js` |
| ¿Cómo calcular cupos? | `backend/src/services/cuposService.js` |
| ¿Cómo agregar nuevas rutas? | `backend/src/routes/` → crear nuevo archivo |

---

## ✅ Checklist de Archivos Creados/Actualizados

- [x] Modelos (Usuario, Menu, Pedido, Historial)
- [x] Repositorios (PedidoRepository)
- [x] Servicios (cuposService, totalesService)
- [x] Controladores (pedidosController)
- [x] Middlewares (auth, errorHandler, roles)
- [x] Rutas (pedidos.routes)
- [x] Scripts (init-db, seed)
- [x] Frontend componentes (auth, common, pedidos)
- [x] Frontend páginas (login, listado, detalle)
- [x] Frontend servicios (auth, api, pedidos)
- [x] Frontend hooks (useAuth)
- [x] Documentación completa

---

Para explorar el proyecto de forma ordenada, comienza con [SETUP.md](./SETUP.md).

Para entender la arquitectura, lee [ARQUITECTURA.md](./ARQUITECTURA.md).

Para ver detalles técnicos, consulta [ESTRUCTURA_COMPLETA.md](./ESTRUCTURA_COMPLETA.md).
