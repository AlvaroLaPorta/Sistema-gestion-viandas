require('dotenv').config();
const { sequelize } = require('../db');
require('../models');

async function main() {
  await sequelize.sync({ alter: true });
  console.log('Base de datos inicializada.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});