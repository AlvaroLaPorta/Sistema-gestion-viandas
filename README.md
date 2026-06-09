# TP-Integrador



## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

* [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
* [Add files using the command line](https://docs.gitlab.com/topics/git/add_files/#add-files-to-a-git-repository) or push an existing Git repository with the following command:

# TP Integrador

Proyecto base con backend en Express y un frontend en React/Vite para una empresa de venta de viandas.

## Estructura

- `backend/`: API con Express, Sequelize y SQLite.
- `frontend/`: landing page y punto de partida para el sitio comercial.

## Frontend

El frontend incluye una landing moderna para una empresa de viandas con:

- hero con propuesta de valor y CTA de contacto,
- menú semanal con cards,
- planes de suscripción,
- beneficios del servicio,
- testimonios y bloque final de contacto.

## Cómo ejecutarlo

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Por defecto el frontend corre en `http://localhost:5173` y el backend en `http://localhost:3000`.

