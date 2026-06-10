process.env.JWT_SECRET = 'test-secret';
process.env.DB_STORAGE = 'data/test.sqlite';

const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../src/app');
const { sequelize, Usuario, Menu, Pedido } = require('../src/models');

let testData = {};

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

  const pedidos = await Pedido.bulkCreate([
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

  testData = { admin, usuario1, usuario2, menu, pedidos };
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

describe('Listado de Pedidos', () => {
  test('lista los pedidos del usuario actual sin token debería fallar', async () => {
    await request(app)
      .get('/api/pedidos')
      .expect(401);
  });

  test('lista los pedidos del usuario actual con token valido', async () => {
    const token = await login('uno@test.com');

    const response = await request(app)
      .get('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    // Verifica que solo vea sus propios pedidos
    expect(response.body.every(p => p.usuarioId === testData.usuario1.id)).toBe(true);
  });

  test('admin puede ver todos los pedidos', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .get('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    // Admin debe ver más de 1 usuario
    const usuariosUnicos = new Set(response.body.map(p => p.usuarioId));
    expect(usuariosUnicos.size).toBeGreaterThan(1);
  });
});

describe('Detalle de Pedido', () => {
  test('obtiene detalle de pedido existente', async () => {
    const token = await login('uno@test.com');
    const pedido = testData.pedidos[0]; // Primer pedido de usuario1

    const response = await request(app)
      .get(`/api/pedidos/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.id).toBe(pedido.id);
    expect(response.body.cantidad).toBe(pedido.cantidad);
  });

  test('retorna 404 para pedido inexistente', async () => {
    const token = await login('uno@test.com');

    await request(app)
      .get('/api/pedidos/99999')
      .set('Authorization', `Bearer ${token}`)
      .expect(404);
  });

  test('rechaza acceso a detalle sin token', async () => {
    const pedido = testData.pedidos[0];

    await request(app)
      .get(`/api/pedidos/${pedido.id}`)
      .expect(401);
  });
});

describe('Validación de Cantidad en Creación', () => {
  test('rechaza creación de pedido con cantidad 0', async () => {
    const token = await login('uno@test.com');
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    await request(app)
      .post('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 0 })
      .expect(400);
  });

  test('rechaza creación de pedido con cantidad negativa', async () => {
    const token = await login('uno@test.com');
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    await request(app)
      .post('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: -5 })
      .expect(400);
  });

  test('rechaza creación de pedido con cantidad no numérica', async () => {
    const token = await login('uno@test.com');
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    await request(app)
      .post('/api/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 'abc' })
      .expect(400);
  });

  test('rechaza creación sin token', async () => {
    const menu = await Menu.findOne({ where: { nombre: 'Menu cupo justo' } });

    await request(app)
      .post('/api/pedidos')
      .send({ menuId: menu.id, cantidad: 1 })
      .expect(401);
  });
});

describe('Cambio de Estado', () => {
  test('rechaza cambio de estado sin token', async () => {
    const pedido = await Pedido.findOne();

    await request(app)
      .patch(`/api/pedidos/${pedido.id}/estado`)
      .send({ estado: 'confirmado' })
      .expect(401);
  });

  test('rechaza cambio a estado invalido', async () => {
    const token = await login('admin@test.com');
    const pedido = await Pedido.findOne();

    await request(app)
      .patch(`/api/pedidos/${pedido.id}/estado`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'entregado' })
      .expect(400);
  });

  test('rechaza cambio de estado para pedido inexistente', async () => {
    const token = await login('admin@test.com');

    await request(app)
      .patch('/api/pedidos/99999/estado')
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(404);
  });
});
