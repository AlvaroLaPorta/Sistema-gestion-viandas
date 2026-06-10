# TP Integrador

Repositorio base del proyecto parcial con backend en Express + Sequelize y frontend en React + Vite.

## Estructura

- `backend/src/`: implementación canonical del backend.
- `backend/data/db.sqlite`: archivo físico de SQLite.
- `frontend/src/`: app React organizada por auth, componentes, páginas, hooks y servicios.

## Backend

- `backend/src/app.js`: configura Express, rutas y manejo de errores.
- `backend/src/db.js`: configuración de Sequelize con SQLite.
- `backend/src/models/`: `Usuario.js`, `Menu.js`, `Pedido.js`, `Historial.js`.
- `backend/src/repositories/`: acceso a datos, por ejemplo `PedidoRepository.js`.
- `backend/src/services/`: reglas de negocio para cupos y totales.
- `backend/src/controllers/`: manejo de peticiones y respuestas.
- `backend/src/middlewares/`: JWT, control de roles y error handler.
- `backend/src/routes/`: definición de endpoints.
- `backend/src/scripts/`: seeders de carga inicial.
- `backend/tests/`: pruebas con Jest y Supertest.

## Frontend

- `frontend/src/components/auth/AuthContext.jsx`: proveedor de sesión.
- `frontend/src/components/common/Navbar.jsx` y `ProtectedRoute.jsx`.
- `frontend/src/components/pedidos/PedidoTable.jsx` y `Filtros.jsx`.
- `frontend/src/pages/LoginPage.jsx`, `ListadoPage.jsx`, `DetallePage.jsx`.
- `frontend/src/services/auth.service.js`: token en Local Storage.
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
