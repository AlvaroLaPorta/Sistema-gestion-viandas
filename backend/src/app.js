require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');
const { setupHistorialHooks } = require('./middlewares/historialAuto.middleware');

const app = express();

if (!process.env.JWT_SECRET) {
  console.error('FATAL ERROR: JWT_SECRET is not defined.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Registrar hooks de auditoría automática
setupHistorialHooks();

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use(errorMiddleware);

module.exports = app;
