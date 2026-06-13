# TP Viandas (Integrador)

Descripción
Proyecto con frontend (React + Vite) y backend (Node + Express + Sequelize + SQLite). Esta documentación ha sido consolidada aquí para facilitar el uso.

Requisitos
- Node.js (>=16)
- npm o yarn

Instalación
1. Backend: cd backend && npm install
2. Frontend: cd frontend && npm install

Variables de entorno (backend)
Crear un archivo .env en /backend con al menos:
- PORT=3001
- JWT_SECRET=tu_secreto
(Otras variables pueden existir según el código.)

Base de datos
El backend usa SQLite por defecto. Para cargar datos de ejemplo:
cd backend && npm run seed

Ejecutar en desarrollo
- Backend: cd backend && npm run dev
- Frontend: cd frontend && npm run dev

Construir para producción
- Frontend: cd frontend && npm run build
- Backend: npm start (en el directorio backend)

Tests
- Backend: cd backend && npm test

Estructura resumida
- backend/: servidor Express, modelos Sequelize, scripts
- frontend/: aplicación React con Vite

Ayuda
Para dudas, revisar el código o contactar al autor del proyecto.
