# TP Integrador - Sistema de Gestión de Pedidos

Fullstack application para gestión de menús, pedidos y cupos. Backend en **Node.js + Express + Sequelize**, frontend en **React + Vite**.

## 📋 Documentación

- **[ESTRUCTURA_COMPLETA.md](./ESTRUCTURA_COMPLETA.md)** - Visión general del proyecto
- **[backend/ENTIDADES_SCHEMA.md](./backend/ENTIDADES_SCHEMA.md)** - Esquema de BD y entidades
- **[backend/ESTRUCTURA_BACKEND.md](./backend/ESTRUCTURA_BACKEND.md)** - Detalles del backend
- **[frontend/ESTRUCTURA_FRONTEND.md](./frontend/ESTRUCTURA_FRONTEND.md)** - Detalles del frontend

## 🗂️ Estructura del Proyecto

```
tp-integrador/
├── backend/
│   ├── data/                      # DB SQLite (generada)
│   ├── src/
│   │   ├── models/                # Sequelize models
│   │   ├── repositories/          # Data access layer
│   │   ├── services/              # Business logic
│   │   ├── controllers/           # HTTP handlers
│   │   ├── middlewares/           # Auth, errors, roles
│   │   ├── routes/                # API endpoints
│   │   ├── scripts/               # Seeders
│   │   ├── app.js                 # Express config
│   │   ├── db.js                  # Sequelize config
│   │   └── index.js               # Entry point
│   ├── tests/                     # Jest + Supertest
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/              # AuthContext
│   │   │   ├── common/            # Navbar, ProtectedRoute
│   │   │   └── pedidos/           # Domain components
│   │   ├── pages/                 # Vistas completas
│   │   ├── services/              # HTTP clients
│   │   ├── hooks/                 # Custom hooks
│   │   ├── App.jsx                # Routes config
│   │   └── main.jsx               # Entry point
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
│
├── ESTRUCTURA_COMPLETA.md
├── README.md
└── .gitignore
```

## 📊 Entidades

4 entidades mínimas obligatorias:

| Entidad | Propósito | Campos Principales |
|---------|-----------|-------------------|
| **Usuario** | Usuarios que crean pedidos o administran | id, nombre, email, passwordHash, rol, activo |
| **Menu** | Viandas disponibles por fecha y cupo | id, nombre, descripcion, fecha, tipo, precio, cupoDiario, activo |
| **Pedido** | Solicitud de viandas | id, menuId, usuarioId, fecha, cantidad, turnoEntrega, puntoRetiroODireccion, total, estado, observaciones |
| **Historial** | Auditoría de cambios en pedidos | id, pedidoId, usuarioId, accion, fechaHora, valorAnterior, valorNuevo |

Ver [ENTIDADES_SCHEMA.md](./backend/ENTIDADES_SCHEMA.md) para detalles completos.

## 🚀 Quick Start

### Backend

```bash
cd backend

# Instalar dependencias
npm install

# Inicializar base de datos
npm run init-db

# Cargar datos de prueba
npm run seed

# Iniciar servidor (desarrollo)
npm run dev
# Servidor en http://localhost:3000
```

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
# App en http://localhost:5173
```

## 📡 API Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/api/health` | - | Health check |
| GET | `/api/pedidos` | ✓ | Listar pedidos |
| POST | `/api/pedidos` | ✓ Admin | Crear pedido |
| GET | `/api/pedidos/resumen` | ✓ | Resumen de cupos |

## 🔐 Autenticación

- **Token:** JWT en header `Authorization: Bearer {token}`
- **Storage:** localStorage en frontend
- **Roles:** `usuario` (básico), `admin` (administración)

## 📦 Stack Tecnológico

### Backend
- Node.js + Express
- Sequelize (ORM)
- SQLite3 (base de datos)
- JWT (autenticación)
- Jest + Supertest (testing)

### Frontend
- React 18+
- Vite (build tool)
- React Router (routing)
- Axios (HTTP client)
- CSS (estilos)

## 🛠️ Scripts

### Backend
```bash
npm start          # Producción
npm run dev        # Desarrollo con nodemon
npm run test       # Pruebas Jest
npm run init-db    # Sincronizar base de datos
npm run seed       # Cargar datos de prueba
```

### Frontend
```bash
npm run dev        # Desarrollo
npm run build      # Build producción
npm run preview    # Preview de build
```

## 📝 Variables de Entorno

### Backend (`.env`)
```env
PORT=3000
SQLITE_STORAGE=./data/db.sqlite
NODE_ENV=development
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:3000/api
```

Ver `.env.example` en cada carpeta para más detalles.

## 🏗️ Arquitectura

### Backend - Flujo de Petición
```
Routes → Middlewares (Auth, Roles) → Controllers → Services → Repositories → Models → BD
```

### Frontend - Componentes
```
App (Routes)
  └─ AuthProvider
      ├─ LoginPage
      └─ ProtectedRoute
          ├─ ListadoPage (+ Filtros, PedidoTable)
          └─ DetallePage
```

## ✅ Checklist de Implementación

- [x] 4 entidades (Usuario, Menu, Pedido, Historial)
- [x] Sequelize + SQLite
- [x] Estructura Backend (models, repositories, services, controllers, middlewares, routes)
- [x] Estructura Frontend (components, pages, services, hooks)
- [x] AuthContext para sesión
- [x] ProtectedRoute para rutas autenticadas
- [x] Servicios HTTP con Axios
- [x] Scripts de inicialización y seed

## 📚 Recursos

- [Documentación Express](https://expressjs.com/)
- [Documentación Sequelize](https://sequelize.org/)
- [Documentación React](https://react.dev/)
- [Documentación Vite](https://vitejs.dev/)
- [Documentación Axios](https://axios-http.com/)

## 👤 Autor

Generado para TP Integrador 2026

---

Para más detalles, consulta [ESTRUCTURA_COMPLETA.md](./ESTRUCTURA_COMPLETA.md)

- `frontend/src/services/api.service.js`: instancia base de Axios.
- `frontend/src/hooks/useAuth.js`: acceso al contexto de auth.
- `frontend/src/App.jsx`: rutas y wildcard `*`.

## Arranque

1. Instalar dependencias dentro de cada carpeta:

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. Levantar el backend:

   ```bash
   cd backend
   npm run dev
   ```

3. Levantar el frontend:

   ```bash
   cd frontend
   npm run dev
   ```

## Variables de entorno

- `backend/.env`: `PORT`, `SQLITE_STORAGE`.
- `frontend/.env`: `VITE_API_URL`.
