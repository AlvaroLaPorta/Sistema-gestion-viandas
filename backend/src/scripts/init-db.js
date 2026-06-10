require('dotenv').config();
const { sequelize } = require('../db');
require('../models');

async function main() {
  try {
    await sequelize.sync({ alter: true });
    console.log('Base de datos inicializada correctamente.');
    process.exit(0);
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
    process.exit(1);
  }
}

main();
