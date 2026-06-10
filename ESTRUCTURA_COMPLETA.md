# TP Integrador - Estructura Completa del Proyecto

## Visión General

Proyecto fullstack con **Node.js + Express + Sequelize + SQLite** en backend y **React + Vite** en frontend.

```
tp-integrador/
├── backend/                    # API REST (Node.js)
│   ├── data/                  # Persistencia SQLite
│   ├── src/
│   │   ├── models/            # Definiciones de entidades (Sequelize)
│   │   ├── repositories/      # Data Access Layer
│   │   ├── services/          # Reglas de negocio
│   │   ├── controllers/       # Manejo de HTTP
│   │   ├── middlewares/       # Auth, errors, roles
│   │   ├── routes/            # Definición de endpoints
│   │   ├── scripts/           # Seeders e inicialización
│   │   ├── app.js             # Configuración Express
│   │   ├── db.js              # Configuración Sequelize
│   │   └── index.js           # Punto de entrada
│   ├── tests/                 # Pruebas (Jest + Supertest)
│   ├── package.json
│   └── .env
│
├── frontend/                   # SPA (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/          # AuthContext
│   │   │   ├── common/        # Navbar, ProtectedRoute
│   │   │   └── pedidos/       # PedidoTable, Filtros
│   │   ├── pages/             # Vistas (LoginPage, ListadoPage, etc.)
│   │   ├── services/          # Clientes HTTP, helpers
│   │   ├── hooks/             # Custom hooks (useAuth)
│   │   ├── App.jsx            # Raíz de rutas
│   │   ├── main.jsx           # Punto de entrada
│   │   └── styles.css         # Estilos globales
│   ├── vite.config.js
│   ├── package.json
│   └── .env
│
├── README.md                   # Este archivo
├── ENTIDADES_SCHEMA.md        # Esquema de BD y entidades
├── ESTRUCTURA_BACKEND.md      # Documentación del backend
└── ESTRUCTURA_FRONTEND.md     # Documentación del frontend
```

---

## Entidades

4 entidades mínimas obligatorias:

### 1. **Usuario**
- **Propósito:** Usuarios que crean pedidos o administran menús/cupos
- **Campos:** id, nombre, email, passwordHash, rol, activo
- **Relaciones:** 1:N con Pedidos, 1:N con Historial

### 2. **Menu**
- **Propósito:** Viandas disponibles por fecha y cupo
- **Campos:** id, nombre, descripcion, fecha, tipo, precio, cupoDiario, activo
- **Relaciones:** 1:N con Pedidos

### 3. **Pedido**
- **Propósito:** Solicitud de viandas
- **Campos:** id, menuId, usuarioId, fecha, cantidad, turnoEntrega, puntoRetiroODireccion, total, estado, observaciones
- **Relaciones:** N:1 con Usuario, N:1 con Menu, 1:N con Historial

### 4. **Historial (historial_pedidos)**
- **Propósito:** Auditoría de cambios en pedidos
- **Campos:** id, pedidoId, usuarioId, accion, fechaHora, valorAnterior, valorNuevo
- **Relaciones:** N:1 con Pedido, N:1 con Usuario

Ver [ENTIDADES_SCHEMA.md](./backend/ENTIDADES_SCHEMA.md) para detalles.

---

## Arquitectura Backend

### Capas

```
HTTP Request
    ↓
[Routes] (pedidos.routes.js)
    ↓
[Middlewares] (auth.js, roles.js)
    ↓
[Controllers] (pedidosController.js) ← Maneja HTTP
    ↓
[Services] (cuposService.js, totalesService.js) ← Reglas de negocio
    ↓
[Repositories] (PedidoRepository.js) ← Acceso a datos
    ↓
[Models] (Pedido.js) ← Sequelize
    ↓
[Database] (db.sqlite)
    ↓
HTTP Response
```

### Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/api/pedidos` | ✓ | Listar pedidos |
| POST | `/api/pedidos` | ✓ Admin | Crear pedido |
| GET | `/api/pedidos/resumen` | ✓ | Resumen de cupos |

Ver [ESTRUCTURA_BACKEND.md](./backend/ESTRUCTURA_BACKEND.md) para detalles completos.

---

## Arquitectura Frontend

### Componentes

```
App (Rutas)
  ├── AuthProvider
  │   ├── LoginPage
  │   └── ProtectedRoute
  │       ├── AppLayout
  │       │   ├── Navbar
  │       │   └── Outlet
  │       │       ├── ListadoPage
  │       │       │   ├── Filtros
  │       │       │   └── PedidoTable
  │       │       └── DetallePage
```

### Flujo de Autenticación

1. Usuario accede → Sin token → Redirige a `/login`
2. LoginPage → Ingresa credenciales
3. `auth.service.js` → Envía a backend
4. Backend valida → Retorna JWT
5. `AuthContext.login()` → Guarda en localStorage
6. Redirige a `/pedidos`
7. `useAuth()` proporciona token a componentes

### Servicios HTTP

```javascript
// Servicio de pedidos
import * as pedidosService from '../services/pedidosService';

const pedidos = await pedidosService.listarPedidos();
```

```javascript
// Acceso a autenticación
import { useAuth } from '../hooks/useAuth';

const { token, isAuthenticated, login, logout } = useAuth();
```

Ver [ESTRUCTURA_FRONTEND.md](./frontend/ESTRUCTURA_FRONTEND.md) para detalles completos.

---

## Setup Inicial

### Backend

```bash
cd backend

# 1. Instalar dependencias
npm install

# 2. Crear archivo .env (opcional, tiene defaults)
echo "PORT=3000
SQLITE_STORAGE=./data/db.sqlite" > .env

# 3. Inicializar base de datos
npm run init-db

# 4. Cargar datos de prueba
npm run seed

# 5. Iniciar servidor
npm run dev
# Servidor en http://localhost:3000
```

### Frontend

```bash
cd frontend

# 1. Instalar dependencias
npm install

# 2. Crear archivo .env (opcional, tiene defaults)
echo "VITE_API_URL=http://localhost:3000/api" > .env

# 3. Iniciar servidor de desarrollo
npm run dev
# App en http://localhost:5173
```

---

## Scripts Disponibles

### Backend

```bash
npm start      # Iniciar producción
npm run dev    # Iniciar con nodemon
npm run test   # Ejecutar tests (Jest)
npm run init-db # Sincronizar BD
npm run seed   # Cargar datos de prueba
```

### Frontend

```bash
npm run dev    # Iniciar servidor de desarrollo
npm run build  # Build para producción
npm run preview # Preview de build
```

---

## Stack Tecnológico

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **Sequelize** - ORM para SQL
- **SQLite3** - Base de datos relacional
- **Jest** - Testing framework
- **Supertest** - HTTP assertions

### Frontend
- **React** - UI library
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **React Router** - Enrutamiento
- **CSS** - Estilos

---

## Variables de Entorno

### Backend (`.env`)
```env
PORT=3000
SQLITE_STORAGE=./data/db.sqlite
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:3000/api
```

---

## Notas Importantes

1. **Autenticación:**
   - Backend valida JWT en header `Authorization: Bearer {token}`
   - Frontend almacena token en localStorage
   - Interceptor de Axios agrega token automáticamente

2. **Base de Datos:**
   - SQLite se inicializa automáticamente en `src/index.js`
   - Schema se sincroniza con modelos de Sequelize
   - Datos de prueba en `src/scripts/seed.js`

3. **Roles:**
   - `usuario` - Puede listar y crear pedidos
   - `admin` - Acceso completo a administración

4. **Timestamps:**
   - Eliminados de las entidades para cumplir especificaciones exactas
   - Historial registra `fechaHora` explícitamente

---

## Recursos

- [Entidades y Esquema](./backend/ENTIDADES_SCHEMA.md)
- [Estructura Backend Detallada](./backend/ESTRUCTURA_BACKEND.md)
- [Estructura Frontend Detallada](./frontend/ESTRUCTURA_FRONTEND.md)
- [Documentación Express](https://expressjs.com/)
- [Documentación Sequelize](https://sequelize.org/)
- [Documentación React](https://react.dev/)
- [Documentación Vite](https://vitejs.dev/)

---

## Autor
Generado para TP Integrador 2026
