require('dotenv').config();
const { sequelize, Usuario, Menu } = require('../models');

async function main() {
  await sequelize.sync({ force: true });

  await Usuario.bulkCreate([
    { nombre: 'Admin', email: 'admin@demo.com', rol: 'admin' },
    { nombre: 'Usuario Demo', email: 'usuario@demo.com', rol: 'usuario' },
  ]);

  await Menu.bulkCreate([
    { nombre: 'Menú Ejecutivo', cuposDisponibles: 12, precioUnitario: 1500 },
    { nombre: 'Menú Vegetariano', cuposDisponibles: 8, precioUnitario: 1300 },
  ]);

  console.log('Seed completado.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});