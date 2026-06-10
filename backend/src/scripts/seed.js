require('dotenv').config();
const { sequelize, Usuario, Menu, Pedido, Historial } = require('../models');

async function main() {
  await sequelize.sync({ force: true });

  // Crear usuarios
  const usuarios = await Usuario.bulkCreate([
    { 
      nombre: 'Admin User', 
      email: 'admin@demo.com', 
      passwordHash: 'hash_demo_admin',
      rol: 'admin',
      activo: true
    },
    { 
      nombre: 'Usuario Demo', 
      email: 'usuario@demo.com', 
      passwordHash: 'hash_demo_usuario',
      rol: 'usuario',
      activo: true
    },
  ]);

  // Crear menús
  const menus = await Menu.bulkCreate([
    { 
      nombre: 'Milanesa con ensalada', 
      descripcion: 'Milanesa de pollo con guarnición',
      fecha: '2026-06-18',
      tipo: 'clasico',
      precio: 4500,
      cupoDiario: 80,
      activo: true
    },
    { 
      nombre: 'Ensalada vegetariana', 
      descripcion: 'Ensalada fresca con verduras de temporada',
      fecha: '2026-06-18',
      tipo: 'vegetariano',
      precio: 3500,
      cupoDiario: 40,
      activo: true
    },
  ]);

  console.log('Seed completado.');
  console.log('Usuarios creados:', usuarios.length);
  console.log('Menús creados:', menus.length);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});