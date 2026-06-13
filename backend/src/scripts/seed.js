require('dotenv').config();

const bcrypt = require('bcryptjs');
const { sequelize, Usuario, Menu, Pedido, Historial } = require('../models');

const seed = async () => {
  await sequelize.sync({ force: true });

  const [adminHash, usuarioHash] = await Promise.all([
    bcrypt.hash('admin123', 12),
    bcrypt.hash('usuario123', 12)
  ]);

  const usuarios = await Usuario.bulkCreate([
    { nombre: 'Admin Viandas', email: 'admin@viandas.com', passwordHash: adminHash, rol: 'admin' },
    { nombre: 'Ana Usuario', email: 'ana@viandas.com', passwordHash: usuarioHash, rol: 'usuario' },
    { nombre: 'Bruno Usuario', email: 'bruno@viandas.com', passwordHash: usuarioHash, rol: 'usuario' }
  ]);

  const menus = await Menu.bulkCreate([
    { nombre: 'Milanesa con pure', descripcion: 'Milanesa al horno con pure mixto', precio: 4500, cupoDiario: 20, fecha: '2026-06-11', tipo: 'Normal' },
    { nombre: 'Tarta integral', descripcion: 'Tarta de verduras con ensalada', precio: 3800, cupoDiario: 18, fecha: '2026-06-11', tipo: 'Vegetariano' },
    { nombre: 'Pollo grillado', descripcion: 'Pollo con arroz y vegetales', precio: 4300, cupoDiario: 22, fecha: '2026-06-12', tipo: 'Normal' },
    { nombre: 'Pastas caseras', descripcion: 'Fideos con salsa fileto', precio: 4100, cupoDiario: 16, fecha: '2026-06-12', tipo: 'Normal' },
    { nombre: 'Ensalada proteica', descripcion: 'Base verde, huevo, pollo y legumbres', precio: 3900, cupoDiario: 14, fecha: '2026-06-13', tipo: 'Sin TACC' },
    { nombre: 'Wok vegetariano', descripcion: 'Vegetales salteados con arroz yamani', precio: 4000, cupoDiario: 15, fecha: '2026-06-13', tipo: 'Vegetariano' }
  ]);

  const pedidosData = [
    [1, 1, 2, 'pendiente'],
    [2, 1, 3, 'confirmado'],
    [1, 2, 1, 'pendiente'],
    [2, 2, 2, 'cancelado'],
    [1, 3, 2, 'confirmado'],
    [2, 3, 1, 'pendiente'],
    [1, 4, 3, 'pendiente'],
    [2, 4, 2, 'confirmado'],
    [1, 5, 1, 'cancelado'],
    [2, 5, 2, 'pendiente'],
    [1, 6, 1, 'confirmado'],
    [2, 6, 3, 'pendiente']
  ];

  for (const [usuarioIndex, menuIndex, cantidad, estado] of pedidosData) {
    const usuario = usuarios[usuarioIndex];
    const menu = menus[menuIndex - 1];
    const pedido = await Pedido.create({
      usuarioId: usuario.id,
      menuId: menu.id,
      cantidad,
      total: cantidad * Number(menu.precio),
      estado,
      fecha: menu.fecha
    });

    await Historial.create({
      pedidoId: pedido.id,
      usuarioId: usuario.id,
      accion: 'SEED',
      detalle: `Pedido inicial en estado ${estado}`
    });
  }

  console.log('Seed completado: 6 menus, 3 usuarios, 12 pedidos.');
  await sequelize.close();
};

seed().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exit(1);
});
