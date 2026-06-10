# TP Viandas 2026

Sistema full stack de gestion de viandas con backend Node.js/Express, Sequelize/SQLite y frontend React/Vite.

## Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

La API queda disponible en `http://localhost:3001/api`.

El archivo SQLite persistente se crea en `backend/data/db.sqlite` al ejecutar `npm run seed` o al iniciar el servidor.

Usuarios cargados por seed:

- `admin@viandas.com` / `admin123` rol `admin`
- `ana@viandas.com` / `usuario123` rol `usuario`
- `bruno@viandas.com` / `usuario123` rol `usuario`

Pruebas:

```bash
cd backend
npm test
```

Endpoints principales:

- `POST /api/auth/login`
- `GET /api/menus`
- `POST /api/menus` requiere rol `admin`
- `GET /api/pedidos`
- `GET /api/pedidos/:id`
- `POST /api/pedidos`
- `PATCH /api/pedidos/:id/estado` requiere rol `admin`

## Frontend

```bash
cd frontend
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173`.

Si la API corre en otra URL, crear `.env` en `frontend`:

```bash
VITE_API_URL=http://localhost:3001/api
```
