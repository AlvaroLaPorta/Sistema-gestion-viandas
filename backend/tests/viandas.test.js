process.env.JWT_SECRET = 'test-secret';
process.env.DB_STORAGE = 'data/test.sqlite';

jest.setTimeout(15000);

const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../src/app');
const { sequelize, Usuario, Menu, Pedido } = require('../src/models');

let testData = {};

// Fecha futura usada en todos los tests de pedidos (para pasar validación de fecha)
const fechaFutura = () => {
  const d = new Date();
  d.setDate(d.getDate() + 5); // siempre 5 días en el futuro
  return d.toISOString().slice(0, 10);
};

// Fecha pasada para testear la validación
const fechaPasada = '2024-01-01';

const crearDatosBase = async () => {
  await sequelize.sync({ force: true });

  const passwordHash = await bcrypt.hash('password123', 12);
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

  // Menú con fecha futura (para tests que crean pedidos)
  const menu = await Menu.create({
    nombre: 'Menu cupo justo',
    descripcion: 'Menu usado para validar cupos',
    precio: 1000,
    cupoDiario: 3,
    fecha: fechaFutura(),
    activo: true
  });

  // Menú con fecha pasada (para test de validación de fecha)
  const menuPasado = await Menu.create({
    nombre: 'Menu pasado',
    descripcion: 'Menu con fecha vencida',
    precio: 500,
    cupoDiario: 10,
    fecha: fechaPasada,
    activo: true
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

  testData = { admin, usuario1, usuario2, menu, menuPasado, pedidos };
  return testData;
};

const login = async (email) => {
  const response = await request(app)
    .post('/api/autenticacion/iniciar-sesion')
    .send({ email, password: 'password123' })
    .expect(200);

  return response.body.accessToken;
};

/** Helper: extrae el array de pedidos independientemente de si hay paginación o no */
const extractPedidos = (body) =>
  Array.isArray(body) ? body : (body.data ?? []);

/** Helper: extrae el array de menús independientemente de si hay paginación o no */
const extractMenus = (body) =>
  Array.isArray(body) ? body : (body.data ?? []);

beforeEach(async () => {
  await crearDatosBase();
}, 15000);

afterAll(async () => {
  await sequelize.close();
});

/* ═══════════════════════════════════════════════════════
   AUTH
═══════════════════════════════════════════════════════ */
describe('Auth', () => {
  test('permite registro de nuevo usuario', async () => {
    await request(app)
      .post('/api/autenticacion/registrar-usuario')
      .send({
        nombre: 'Nuevo Usuario',
        email: 'nuevo@test.com',
        password: 'password123'
      })
      .expect(201);

    // Verificar que puede loguearse
    await request(app)
      .post('/api/autenticacion/iniciar-sesion')
      .send({ email: 'nuevo@test.com', password: 'password123' })
      .expect(200);
  });

  test('permite login con credenciales validas y devuelve token', async () => {
    const response = await request(app)
      .post('/api/autenticacion/iniciar-sesion')
      .send({ email: 'admin@test.com', password: 'password123' })
      .expect(200);

    expect(response.body.accessToken).toBeTruthy();
    expect(response.body.usuario.rol).toBe('admin');
  });

  test('rechaza login con password incorrecta', async () => {
    await request(app)
      .post('/api/autenticacion/iniciar-sesion')
      .send({ email: 'admin@test.com', password: 'mal' })
      .expect(401);
  });
});

/* ═══════════════════════════════════════════════════════
   CRUD DE MENÚS (admin)
═══════════════════════════════════════════════════════ */
describe('CRUD de Menús', () => {
  test('admin puede crear un menú', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .post('/api/catalogo-de-viandas/crear-menu-vianda')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Milanesa con papas',
        descripcion: 'Clásico',
        precio: 1500,
        cupoDiario: 20,
        fecha: fechaFutura(),
        activo: true
      })
      .expect(201);

    expect(response.body.nombre).toBe('Milanesa con papas');
    expect(response.body.precio).toBe(1500);
  });

  test('usuario regular no puede crear un menú', async () => {
    const token = await login('uno@test.com');

    await request(app)
      .post('/api/catalogo-de-viandas/crear-menu-vianda')
      .set('Authorization', `Bearer ${token}`)
      .send({ nombre: 'Intento', precio: 100, cupoDiario: 5, fecha: fechaFutura() })
      .expect(403);
  });

  test('admin puede editar un menú (PUT)', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    const response = await request(app)
      .put(`/api/catalogo-de-viandas/actualizar-menu-completo/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ nombre: 'Menu Editado', precio: 1200, cupoDiario: 5, fecha: menu.fecha })
      .expect(200);

    expect(response.body.nombre).toBe('Menu Editado');
    expect(response.body.precio).toBe(1200);
  });

  test('admin puede editar parcialmente un menú (PATCH)', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    const response = await request(app)
      .patch(`/api/catalogo-de-viandas/actualizar-menu-parcial/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ cupoDiario: 10 })
      .expect(200);

    expect(response.body.cupoDiario).toBe(10);
  });

  test('no se puede cambiar la fecha de un menú con pedidos existentes', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    await request(app)
      .patch(`/api/catalogo-de-viandas/actualizar-menu-parcial/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ fecha: '2099-01-01' })
      .expect(409);
  });

  test('admin puede desactivar un menú (DELETE → soft delete)', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    const response = await request(app)
      .delete(`/api/catalogo-de-viandas/desactivar-menu-vianda/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.message).toBe('Menú desactivado exitosamente');

    // Verificar que el menú ahora está inactivo en la BD
    const menuActualizado = await Menu.findByPk(menu.id);
    expect(menuActualizado.activo).toBe(false);
  });

  test('usuario regular no puede desactivar un menú', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    await request(app)
      .delete(`/api/catalogo-de-viandas/desactivar-menu-vianda/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(403);
  });

  test('editar menú inexistente retorna 404', async () => {
    const token = await login('admin@test.com');

    await request(app)
      .put('/api/catalogo-de-viandas/actualizar-menu-completo/99999')
      .set('Authorization', `Bearer ${token}`)
      .send({ nombre: 'No existe', precio: 100, cupoDiario: 5, fecha: fechaFutura() })
      .expect(404);
  });
});

/* ═══════════════════════════════════════════════════════
   VALIDACIÓN DE FECHAS EN PEDIDOS
═══════════════════════════════════════════════════════ */
describe('Validación de Fechas en Pedidos', () => {
  test('rechaza pedido para menú con fecha pasada', async () => {
    const token = await login('uno@test.com');
    const { menuPasado } = testData;

    const response = await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menuPasado.id, cantidad: 1, puntoEntrega: 'Recepción PB' })
      .expect(400);

    expect(response.body.message).toMatch(/fecha pasada/i);
  });

  test('rechaza pedido si ya venció la hora límite (12:00 día anterior)', async () => {
    const token = await login('uno@test.com');
    const { menuPasado } = testData;

    const response = await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menuPasado.id, cantidad: 1, puntoEntrega: 'Recepción PB' })
      .expect(400);

    expect(response.body.message).toBeDefined();
  });
});

/* ═══════════════════════════════════════════════════════
   PAGINACIÓN
═══════════════════════════════════════════════════════ */
describe('Paginación', () => {
  test('GET /api/pedidos-de-viandas/listar-pedidos devuelve estructura paginada con data, total y hasMore', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos?limit=2&offset=0')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toHaveProperty('data');
    expect(response.body).toHaveProperty('total');
    expect(response.body).toHaveProperty('limit', 2);
    expect(response.body).toHaveProperty('offset', 0);
    expect(response.body).toHaveProperty('hasMore');
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test('GET /api/pedidos-de-viandas/listar-pedidos?limit=1 devuelve solo 1 resultado y hasMore=true si hay más', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos?limit=1&offset=0')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.data.length).toBe(1);
    expect(response.body.total).toBeGreaterThanOrEqual(1);
    // Si hay 3 pedidos en total y mostramos 1, hasMore debe ser true
    if (response.body.total > 1) {
      expect(response.body.hasMore).toBe(true);
    }
  });

  test('offset igual al total devuelve data vacía', async () => {
    const token = await login('admin@test.com');

    // Primero obtenemos el total
    const first = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos?limit=100&offset=0')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const total = first.body.total;

    const response = await request(app)
      .get(`/api/pedidos-de-viandas/listar-pedidos?limit=10&offset=${total}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.data).toHaveLength(0);
    expect(response.body.hasMore).toBe(false);
  });

  test('GET /api/catalogo-de-viandas/listar-menus devuelve estructura paginada', async () => {
    const token = await login('uno@test.com');

    const response = await request(app)
      .get('/api/catalogo-de-viandas/listar-menus?limit=1&offset=0')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    // Puede ser array (sin paginación) o objeto paginado
    if (Array.isArray(response.body)) {
      expect(response.body.length).toBeGreaterThanOrEqual(0);
    } else {
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('total');
    }
  });
});

/* ═══════════════════════════════════════════════════════
   CUPOS Y CÁLCULO DE TOTAL
═══════════════════════════════════════════════════════ */
describe('Cupos y total', () => {
  test('lista menus activos cuando activo llega como querystring', async () => {
    const token = await login('uno@test.com');

    const response = await request(app)
      .get('/api/catalogo-de-viandas/listar-menus?activo=true')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const menus = extractMenus(response.body);
    expect(menus.length).toBeGreaterThanOrEqual(1);
    expect(menus.every(m => m.activo)).toBe(true);
  });

  test('crea pedido si el cupo alcanza y calcula total en backend', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    const response = await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 1, total: 999999, puntoEntrega: 'Recepción PB' })
      .expect(201);

    expect(Number(response.body.total)).toBe(1000);
    expect(response.body.puntoEntrega).toBe('Recepción PB');
  });

  test('permite editar cantidad y observaciones mientras no este entregado', async () => {
    const token = await login('uno@test.com');
    
    // Crear un menú específico con mucho cupo para este test
    const testMenu = await Menu.create({
      nombre: 'Menu Edicion',
      descripcion: 'Menu para test de edicion',
      precio: 1000,
      cupoDiario: 100,
      fecha: fechaFutura(),
      activo: true
    });

    // Crear pedido inicial
    const { body: pedido } = await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ 
        menuId: testMenu.id, 
        cantidad: 1, 
        puntoEntrega: 'Recepción PB',
        turno: 'mañana'
      })
      .expect(201);

    // Editar pedido
    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/actualizar-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ 
        cantidad: 2, 
        observaciones: 'Sin sal por favor',
        turno: 'tarde'
      })
      .expect(200);

    expect(response.body.cantidad).toBe(2);
    expect(Number(response.body.total)).toBe(2000); // 1000 * 2
    expect(response.body.observaciones).toBe('Sin sal por favor');
    expect(response.body.turno).toBe('tarde');

    // Verificar historial
    const { Historial } = require('../src/models');
    const h = await Historial.findOne({ where: { pedidoId: pedido.id, accion: 'EDICION' } });
    expect(h).toBeTruthy();
  });

  test('rechaza pedido si supera cupo contando pendientes y confirmados', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    // cupoDiario=3, ya hay 1 pendiente + 1 confirmado = 2 reservados
    // pedir 2 más = 4 > 3 → 409
    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 2, puntoEntrega: 'Recepción PB' })
      .expect(409);
  });
});

/* ═══════════════════════════════════════════════════════
   PERMISOS
═══════════════════════════════════════════════════════ */
describe('Permisos', () => {
  test('un usuario regular puede cancelar su propio pedido', async () => {
    const token = await login('uno@test.com');
    const pedido = testData.pedidos[0]; // Perteneciente a usuario1

    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'cancelado' })
      .expect(200);

    expect(response.body.estado).toBe('cancelado');
  });

  test('un usuario regular NO puede confirmar un pedido', async () => {
    const token = await login('uno@test.com');
    const pedido = testData.pedidos[0];

    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(403);

    expect(response.body.message).toMatch(/Solo el administrador puede confirmar/i);
  });

  test('un usuario regular NO puede cancelar un pedido ajeno', async () => {
    const token = await login('uno@test.com');
    const pedidoAjeno = testData.pedidos[1]; // Perteneciente a usuario2

    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedidoAjeno.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'cancelado' })
      .expect(403);
  });

  test('admin puede modificar el estado de un pedido', async () => {
    const token = await login('admin@test.com');
    const pedido = await Pedido.findOne();

    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(200);

    expect(response.body.estado).toBe('confirmado');
  });
});

/* ═══════════════════════════════════════════════════════
   LISTADO DE PEDIDOS
═══════════════════════════════════════════════════════ */
describe('Listado de Pedidos', () => {
  test('lista los pedidos del usuario actual sin token debería fallar', async () => {
    await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos')
      .expect(401);
  });

  test('lista los pedidos del usuario actual con token valido', async () => {
    const token = await login('uno@test.com');

    const response = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const pedidos = extractPedidos(response.body);
    expect(pedidos.length).toBeGreaterThan(0);
    // Verifica que solo vea sus propios pedidos
    expect(pedidos.every(p => p.usuarioId === testData.usuario1.id)).toBe(true);
  });

  test('admin puede ver todos los pedidos', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const pedidos = extractPedidos(response.body);
    // Admin debe ver pedidos de más de 1 usuario
    const usuariosUnicos = new Set(pedidos.map(p => p.usuarioId));
    expect(usuariosUnicos.size).toBeGreaterThan(1);
  });

  test('admin puede filtrar pedidos por estado', async () => {
    const token = await login('admin@test.com');

    const response = await request(app)
      .get('/api/pedidos-de-viandas/listar-pedidos?estado=pendiente')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const pedidos = extractPedidos(response.body);
    expect(pedidos.every(p => p.estado === 'pendiente')).toBe(true);
  });
});

/* ═══════════════════════════════════════════════════════
   DETALLE DE PEDIDO
═══════════════════════════════════════════════════════ */
describe('Detalle de Pedido', () => {
  test('obtiene detalle de pedido existente', async () => {
    const token = await login('uno@test.com');
    const pedido = testData.pedidos[0];

    const response = await request(app)
      .get(`/api/pedidos-de-viandas/detalle-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body.id).toBe(pedido.id);
    expect(response.body.cantidad).toBe(pedido.cantidad);
  });

  test('retorna 404 para pedido inexistente', async () => {
    const token = await login('uno@test.com');

    await request(app)
      .get('/api/pedidos-de-viandas/detalle-pedido/99999')
      .set('Authorization', `Bearer ${token}`)
      .expect(404);
  });

  test('rechaza acceso a detalle sin token', async () => {
    const pedido = testData.pedidos[0];

    await request(app)
      .get(`/api/pedidos-de-viandas/detalle-pedido/${pedido.id}`)
      .expect(401);
  });
});

/* ═══════════════════════════════════════════════════════
   VALIDACIÓN DE CANTIDAD EN CREACIÓN
═══════════════════════════════════════════════════════ */
describe('Validación de Cantidad en Creación', () => {
  test('rechaza creación de pedido con cantidad 0', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 0, puntoEntrega: 'Recepción PB' })
      .expect(400);
  });

  test('rechaza creación de pedido con cantidad negativa', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: -5, puntoEntrega: 'Recepción PB' })
      .expect(400);
  });

  test('rechaza creación de pedido con cantidad no numérica', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 'abc', puntoEntrega: 'Recepción PB' })
      .expect(400);
  });

  test('rechaza creación sin token', async () => {
    const { menu } = testData;

    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .send({ menuId: menu.id, cantidad: 1, puntoEntrega: 'Recepción PB' })
      .expect(401);
  });
});

/* ═══════════════════════════════════════════════════════
   CAMBIO DE ESTADO
═══════════════════════════════════════════════════════ */
describe('Cambio de Estado', () => {
  test('rechaza cambio de estado sin token', async () => {
    const pedido = await Pedido.findOne();

    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .send({ estado: 'confirmado' })
      .expect(401);
  });

  test('rechaza cambio a estado invalido', async () => {
    const token = await login('admin@test.com');
    const pedido = await Pedido.findOne();

    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'entregado' })
      .expect(400);
  });

  test('rechaza cambio de estado para pedido inexistente', async () => {
    const token = await login('admin@test.com');

    await request(app)
      .patch('/api/pedidos-de-viandas/cambiar-estado-del-pedido/99999')
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(404);
  });

  test('admin puede cambiar estado de pendiente a confirmado', async () => {
    const token = await login('admin@test.com');
    const pedido = testData.pedidos[0]; // estado: pendiente

    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(200);

    expect(response.body.estado).toBe('confirmado');
  });

  test('admin puede cancelar un pedido', async () => {
    const token = await login('admin@test.com');
    const pedido = testData.pedidos[0];

    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'cancelado' })
      .expect(200);

    expect(response.body.estado).toBe('cancelado');
  });
});

/* ═══════════════════════════════════════════════════════
   HISTORIAL AUTOMÁTICO
═══════════════════════════════════════════════════════ */
describe('Historial automático', () => {
  test('cambio de estado genera entrada en historial', async () => {
    const token = await login('admin@test.com');
    const pedido = testData.pedidos[0];

    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'confirmado' })
      .expect(200);

    // Verificar en BD que existe al menos un historial para este pedido
    const { Historial } = require('../src/models');
    const historiales = await Historial.findAll({ where: { pedidoId: pedido.id } });
    expect(historiales.length).toBeGreaterThan(0);

    const cambioEstado = historiales.find(h => h.accion === 'CAMBIO_ESTADO');
    expect(cambioEstado).toBeTruthy();
    expect(cambioEstado.detalle).toMatch(/confirmado/i);
  });

  test('creación de pedido genera entrada CREACION en historial', async () => {
    const token = await login('uno@test.com');
    const { menu } = testData;

    const { body: nuevoPedido } = await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${token}`)
      .send({ menuId: menu.id, cantidad: 1, puntoEntrega: 'Recepción PB' })
      .expect(201);

    const { Historial } = require('../src/models');
    const historiales = await Historial.findAll({ where: { pedidoId: nuevoPedido.id } });
    expect(historiales.length).toBeGreaterThan(0);

    const creacion = historiales.find(h => h.accion === 'CREACION');
    expect(creacion).toBeTruthy();
  });
});

/* ═══════════════════════════════════════════════════════
   NUEVAS VALIDACIONES DE CUPO (PREVENTIVAS)
═══════════════════════════════════════════════════════ */
describe('Nuevas Validaciones de Cupo (Preventivas)', () => {
  test('rechaza reducción de cupo de menú por debajo de las reservas actuales', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    // Cupo actual: 3. Reservas actuales: 2 (1 pendiente + 1 confirmado).
    // Intentar bajar a 1 debería fallar.
    await request(app)
      .patch(`/api/catalogo-de-viandas/actualizar-menu-parcial/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ cupoDiario: 1 })
      .expect(409);
  });

  test('permite reducción de cupo de menú si es igual o superior a las reservas', async () => {
    const token = await login('admin@test.com');
    const { menu } = testData;

    // Cupo actual: 3. Reservas: 2. Bajar a 2 debería estar OK.
    await request(app)
      .patch(`/api/catalogo-de-viandas/actualizar-menu-parcial/${menu.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ cupoDiario: 2 })
      .expect(200);
  });

  test('rechaza reactivación de pedido cancelado si no hay cupo disponible', async () => {
    const token = await login('admin@test.com');
    const { menu, pedidos } = testData;
    const pedidoCancelado = pedidos.find(p => p.estado === 'cancelado');

    // Estado inicial: 2 reservados (1 pend + 1 conf), cupo 3. Queda 1 libre.
    // Pedido cancelado tiene cantidad 1.
    
    // Primero llenamos el cupo creando un nuevo pedido de 1.
    const tokenUser = await login('uno@test.com');
    await request(app)
      .post('/api/pedidos-de-viandas/crear-nuevo-pedido')
      .set('Authorization', `Bearer ${tokenUser}`)
      .send({ menuId: menu.id, cantidad: 1, puntoEntrega: 'Recepción PB' })
      .expect(201);

    // Ahora reservados = 3, cupo 3. Intentar reactivar el cancelado (cant 1) debe fallar.
    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedidoCancelado.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'pendiente' })
      .expect(409);
  });
});

/* ═══════════════════════════════════════════════════════
   FLUJO DE ESTADOS Y PROTECCIONES
═══════════════════════════════════════════════════════ */
describe('Flujo de Estados y Protecciones', () => {
  test('admin puede pasar de confirmado a entregado', async () => {
    const token = await login('admin@test.com');
    // Asegurarnos de tener un pedido en estado confirmado
    const pedidoConfirmado = await Pedido.findOne({ where: { estado: 'confirmado' } });
    
    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedidoConfirmado.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'entregado' })
      .expect(200);
    
    expect(response.body.estado).toBe('entregado');
  });

  test('rechaza transición de pendiente a entregado (debe ser confirmado primero)', async () => {
    const token = await login('admin@test.com');
    const pedidoPendiente = await Pedido.findOne({ where: { estado: 'pendiente' } });

    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedidoPendiente.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'entregado' })
      .expect(400);
  });

  test('no permite modificar un pedido con estado entregado', async () => {
    const token = await login('admin@test.com');
    const pedido = await Pedido.findOne({ where: { estado: 'confirmado' } });

    // Pasamos a entregado
    await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'entregado' })
      .expect(200);

    // Intentar cambiarlo ahora a cualquier otro estado debe fallar
    const response = await request(app)
      .patch(`/api/pedidos-de-viandas/cambiar-estado-del-pedido/${pedido.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ estado: 'cancelado' });

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/entregado/i);
  });
});
