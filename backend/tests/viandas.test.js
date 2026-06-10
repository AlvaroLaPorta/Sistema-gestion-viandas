process.env.JWT_SECRET = 'test-secret';
process.env.DB_STORAGE = 'data/test.sqlite';

const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../src/app');
const { sequelize, Usuario, Menu, Pedido } = require('../src/models');

const crearDatosBase = async () => {
  await sequelize.sync({ force: true });

  const passwordHash = await bcrypt.hash('password123', 10);
  const admin = await Usuario.create({
    nombre: 'Admin Test',
    email: 'admin@test.com',
    passwordHash,
    rol: 'admin'
  });
  const usuario1 = await Usuario.create({
    nombre: 'Usuario Uno',
    email: 'uno@test.com',
    passwordHash,
    rol: 'usuario'
  });
  const usuario2 = await Usuario.create({
    nombre: 'Usuario Dos',
    email: 'dos@test.com',
    passwordHash,
    rol: 'usuario'
  });
  const menu = await Menu.create({
    nombre: 'Menu cupo justo',
    descripcion: 'Menu usado para validar cupos',
    precio: 1000,
    cupoDiario: 3,
    fecha: '2026-06-11'
  });

  await Pedido.bulkCreate([
    {
      usuarioId: usuario1.id,
      menuId: menu.id,
      cantidad: 1,
      total: 1000,
      estado: 'pendiente',
      fecha: menu.fecha
    },
    {
      usuarioId: usuario2.id,
      menuId: menu.id,
      cantidad: 1,
      total: 1000,
      estado: 'confirmado',
      fecha: menu.fecha
    },
    {
      usuarioId: usuario2.id,
      menuId: menu.id,
      cantidad: 1,
      total: 1000,
      estado: 'cancelado',
      fecha: menu.fecha
    }
  ]);

  return { admin, usuario1, usuario2, menu };
};

const login = async (email) => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({ email, password: 'password123' })
    .expect(200);

  return response.body.token;
};

beforeEach(async () => {
  await crearDatosBase();
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth', () => {
  test('permite login con credenciales validas y devuelve token', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@test.com', password: 'password123' })
      .expect(200);

    expect(response.body.token).toBeTruthy();
    expect(response.body.usuario.rol).toBe('admin');
  });

  test('rechaza login con password incorrecta', async () => {
    await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@test.com', password: 'mal' })
      .expect(401);
  });
});

describe('Cupos y total', () => {
  test('lista menus activos cuando activo llega como querystring', async () => {
    const token = await login('uno@test.com');

    const response = await request(app)
      .get('/api/menus?activo=true')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].nombre).toBe('Menu cupo justo');
  });

  test('crea pedido si el cupo pendiente + confirmado alcanza y calcula total en backend', async () => {
    const token = await login('uno@test.com');
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    const response = await request(app)
      .post('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 1, total: 999999 })
      .expect(201);

    expect(Number(response.body.total)).toBe(1000);
  });

  test('rechaza pedido si supera cupo contando pendientes y confirmados', async () => {
    const token = await login('uno@test.com');
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    await request(app)
      .post('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 2 })
      .expect(409);
  });
});

describe('Permisos', () => {
  test('un usuario no puede modificar el estado de un pedido', async () => {
    const token = await login('uno@test.com');
    const pedido = await Pedido.findOne();

    await request(app)
      .patch(`/api/pedidos/${pedido.id}/estado`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(403);
  });

  test('un usuario no puede ver pedidos de otro usuario', async () => {
    const token = await login('uno@test.com');
    const usuario2 = await Usuario.findOne({ where: { email: 'dos@test.com' } });
    const pedidoAjeno = await Pedido.findOne({ where: { usuarioId: usuario2.id } });

    await request(app)
      .get(`/api/pedidos/${pedidoAjeno.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(403);
  });

  test('admin puede modificar el estado de un pedido', async () => {
    const token = await login('admin@test.com');
    const pedido = await Pedido.findOne();

    const response = await request(app)
      .patch(`/api/pedidos/${pedido.id}/estado`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(200);

    expect(response.body.estado).toBe('confirmado');
  });
});
