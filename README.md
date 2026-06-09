# TP Integrador

Repositorio base para el proyecto parcial con backend en Express + Sequelize y frontend en React + Vite.

## Estructura

- `backend/`: API, modelos, middlewares, scripts y pruebas.
- `frontend/`: interfaz en React con páginas, componentes y servicios HTTP.

## Backend

- `backend/app.js`: configura Express, rutas y manejo de errores.
- `backend/db.js`: configuración de Sequelize con SQLite.
- `backend/routes/`: enrutadores de la API.
- `backend/controllers/`: controladores de cada recurso.
- `backend/services/`: reglas de negocio reutilizables.
- `backend/models/`: modelos de Sequelize.
- `backend/middlewares/`: autenticación, validaciones y errores.
- `backend/tests/`: pruebas automatizadas.
- `backend/scripts/`: inicialización y seed de la base.

## Frontend

- `frontend/index.html`: punto de entrada HTML.
- `frontend/src/App.jsx`: layout principal y rutas.
- `frontend/src/pages/`: pantallas principales.
- `frontend/src/components/`: componentes visuales reutilizables.
- `frontend/src/services/`: cliente HTTP y servicios por recurso.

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
