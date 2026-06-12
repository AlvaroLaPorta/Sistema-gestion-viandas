# 🏗️ Arquitectura y Flujos - TP Integrador

Diagramas y explicaciones de la arquitectura del proyecto.

## 1. Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENTE (Navegador)                          │
│  Frontend React + Vite                                            │
│  - App.jsx (Rutas)                                               │
│  - AuthContext (Sesión)                                          │
│  - Components (UI)                                               │
│  - Services (HTTP con Axios)                                     │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP/REST
                           │ JSON
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVIDOR (Node.js)                            │
│  Backend Express + Sequelize                                      │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Routes (/api/pedidos, /api/health, etc.)                   │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Middlewares (auth.js, errorHandler.js, roles.js)          │  │
│  │ - Validar JWT                                              │  │
│  │ - Verificar roles                                          │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Controllers (pedidosController.js)                         │  │
│  │ - Procesar HTTP request/response                           │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Services (cuposService.js, totalesService.js)             │  │
│  │ - Reglas de negocio                                        │  │
│  │ - Cálculos                                                 │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Repositories (PedidoRepository.js)                         │  │
│  │ - Acceso a datos                                           │  │
│  │ - findAll(), findById(), create(), update()                │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Models (Sequelize ORM)                                     │  │
│  │ - Usuario.js, Menu.js, Pedido.js, Historial.js            │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
│  ┌─────────────────────────▼─────────────────────────────────┐  │
│  │ Database Layer (Sequelize Driver)                          │  │
│  └─────────────────────────┬─────────────────────────────────┘  │
│                            │                                    │
└────────────────────────────┼────────────────────────────────────┘
                             │ SQL Queries
                             ▼
                    ┌─────────────────┐
                    │   SQLite3       │
                    │   db.sqlite     │
                    │                 │
                    │ - usuarios      │
                    │ - menus         │
                    │ - pedidos       │
                    │ - historial...  │
                    └─────────────────┘
```

## 2. Flujo de una Petición HTTP (Ej: GET /api/pedidos)

```
1. CLIENTE
   ┌─────────────────────────────────────────┐
   │ Frontend hace petición:                  │
   │ axios.get('/api/pedidos')               │
   │ Header: Authorization: Bearer {token}   │
   └────────────────┬────────────────────────┘
                    │
                    ▼
2. SERVIDOR - Routes
   ┌─────────────────────────────────────────┐
   │ routes/pedidos.routes.js                │
   │ router.get('/', authJwt, ...)           │
   │ → Dispara middleware authJwt            │
   └────────────────┬────────────────────────┘
                    │
                    ▼
3. SERVIDOR - Middleware (Auth)
   ┌─────────────────────────────────────────┐
   │ middlewares/auth.js - authJwt()         │
   │ ✓ Valida Authorization header           │
   │ ✓ Extrae token                          │
   │ ✓ Crea req.user con datos               │
   │ ✗ Si falla: 401 Unauthorized            │
   └────────────────┬────────────────────────┘
                    │
                    ▼
4. SERVIDOR - Middleware (Roles)
   ┌─────────────────────────────────────────┐
   │ middlewares/roles.js - requireRole()    │
   │ ✓ Verifica req.user.rol                 │
   │ ✗ Si falla: 403 Forbidden               │
   └────────────────┬────────────────────────┘
                    │
                    ▼
5. SERVIDOR - Controller
   ┌─────────────────────────────────────────┐
   │ controllers/pedidosController.js         │
   │ listarPedidos(req, res, next)            │
   │ → Llama al servicio/repositorio         │
   └────────────────┬────────────────────────┘
                    │
                    ▼
6. SERVIDOR - Repository
   ┌─────────────────────────────────────────┐
   │ repositories/PedidoRepository.js         │
   │ findAll()                               │
   │ → Usa modelo Sequelize                  │
   └────────────────┬────────────────────────┘
                    │
                    ▼
7. SERVIDOR - ORM (Sequelize)
   ┌─────────────────────────────────────────┐
   │ models/Pedido.js                        │
   │ Pedido.findAll()                        │
   │ → Genera query SQL                      │
   │ SELECT * FROM pedidos                   │
   └────────────────┬────────────────────────┘
                    │
                    ▼
8. BASE DE DATOS
   ┌─────────────────────────────────────────┐
   │ SQLite3 data/db.sqlite                  │
   │ Ejecuta SQL y retorna resultados        │
   └────────────────┬────────────────────────┘
                    │
                    ▼ (Respuesta)
9. SERVIDOR - Controller (Response)
   ┌─────────────────────────────────────────┐
   │ controllers/pedidosController.js         │
   │ res.json({ data: pedidos })             │
   │ → Serializa a JSON                      │
   └────────────────┬────────────────────────┘
                    │
                    ▼ HTTP 200 OK
10. CLIENTE
    ┌─────────────────────────────────────────┐
    │ Frontend recibe respuesta JSON           │
    │ Actualiza estado (useState)              │
    │ Re-renderiza componentes                 │
    │ Usuario ve tabla de pedidos              │
    └─────────────────────────────────────────┘
```

## 3. Flujo de Autenticación (Login)

```
1. USUARIO
   ┌──────────────────────────────────────────────┐
   │ Visita http://localhost:5173                 │
   │ App redirige a /login (sin token)            │
   └────────────┬─────────────────────────────────┘
                │
                ▼
2. LOGINPAGE COMPONENT
   ┌──────────────────────────────────────────────┐
   │ pages/LoginPage.jsx                          │
   │ Muestra formulario:                          │
   │ - Input: email                               │
   │ - Input: password                            │
   │ - Button: Enviar                             │
   └────────────┬─────────────────────────────────┘
                │
                ▼
3. USUARIO COMPLETA FORMULARIO
   ┌──────────────────────────────────────────────┐
   │ Email: usuario@demo.com                      │
   │ Password: cualquiera                         │
   │ Click en "Ingresar"                          │
   └────────────┬─────────────────────────────────┘
                │
                ▼
4. FRONTEND - AUTH SERVICE
   ┌──────────────────────────────────────────────┐
   │ services/auth.service.js + api.service.js    │
   │ POST http://localhost:3000/api/login         │
   │ Body: { email, password }                    │
   └────────────┬─────────────────────────────────┘
                │
                ▼
5. BACKEND - LOGIN ENDPOINT (si existiera)
   ┌──────────────────────────────────────────────┐
   │ routes/auth.routes.js (por crear)            │
   │ POST /api/login                              │
   │ 1. Valida credenciales en BD                 │
   │ 2. Crea JWT token                            │
   │ 3. Retorna { token: "eyJhbG..." }            │
   └────────────┬─────────────────────────────────┘
                │
                ▼
6. FRONTEND - GUARDAR TOKEN
   ┌──────────────────────────────────────────────┐
   │ auth.service.js: saveToken(token)            │
   │ localStorage.setItem('tp-integrador-token',  │
   │                      'eyJhbG...')            │
   └────────────┬─────────────────────────────────┘
                │
                ▼
7. FRONTEND - AUTH CONTEXT
   ┌──────────────────────────────────────────────┐
   │ AuthContext: login(token)                    │
   │ setToken(token)                              │
   │ → isAuthenticated = true                     │
   │ → useAuth() retorna token                    │
   └────────────┬─────────────────────────────────┘
                │
                ▼
8. FRONTEND - NAVIGATE
   ┌──────────────────────────────────────────────┐
   │ Redirige a /pedidos                          │
   │ ProtectedRoute valida: ✓ token existe        │
   │ → Permite acceso                             │
   └────────────┬─────────────────────────────────┘
                │
                ▼
9. APP RENDERIZA
   ┌──────────────────────────────────────────────┐
   │ ListadoPage.jsx                              │
   │ - Navbar (muestra usuario, logout)           │
   │ - Filtros                                    │
   │ - PedidoTable (carga datos)                  │
   └──────────────────────────────────────────────┘
```

## 4. Estructura de Carpetas - Vista en Árbol

```
Backend (Node.js + Express + Sequelize)
src/
├── models/                     ← Definiciones de entidades
│   ├── Usuario.js             (id, nombre, email, passwordHash, rol, activo)
│   ├── Menu.js                (id, nombre, descripcion, fecha, tipo, precio, cupoDiario, activo)
│   ├── Pedido.js              (id, menuId, usuarioId, fecha, cantidad, turnoEntrega, puntoRetiroODireccion, total, estado, observaciones)
│   ├── Historial.js           (id, pedidoId, usuarioId, accion, fechaHora, valorAnterior, valorNuevo)
│   └── index.js               (Exporta todos y define relaciones)
│
├── repositories/              ← Capa de acceso a datos (DAO pattern)
│   └── PedidoRepository.js    (findAll, findById, create, update)
│
├── services/                  ← Reglas de negocio
│   ├── cuposService.js        (calcularCuposDiarios)
│   ├── totalesService.js      (calcularTotalPedido)
│   ├── exampleService.js      (ejemplo)
│   └── index.js               (Exporta todos)
│
├── controllers/               ← Controladores HTTP
│   ├── pedidosController.js   (listarPedidos, crearPedido, resumenPedidos)
│   └── index.js               (Exporta todos)
│
├── middlewares/               ← Middlewares de Express
│   ├── auth.js                (Valida JWT)
│   ├── errorHandler.js        (Manejo global de errores)
│   └── roles.js               (requireRole - control de permisos)
│
├── routes/                    ← Definición de endpoints
│   ├── pedidos.routes.js      (GET/POST /pedidos)
│   └── index.js               (Agrupa todas las rutas)
│
├── scripts/                   ← Scripts de utilidad
│   ├── init-db.js             (Sincroniza BD)
│   └── seed.js                (Carga datos de prueba)
│
├── app.js                     (Configuración Express)
├── db.js                      (Configuración Sequelize + SQLite)
└── index.js                   (Punto de entrada)

data/
└── db.sqlite                  (Base de datos SQLite - generada)

tests/
└── app.test.js                (Pruebas Jest + Supertest)
```

```
Frontend (React + Vite)
src/
├── components/
│   ├── auth/
│   │   └── AuthContext.jsx    (Proveedor de sesión)
│   │
│   ├── common/
│   │   ├── Navbar.jsx         (Navegación, logout)
│   │   └── ProtectedRoute.jsx (Valida autenticación)
│   │
│   ├── pedidos/
│   │   ├── PedidoTable.jsx    (Tabla de pedidos)
│   │   └── Filtros.jsx        (Filtros de búsqueda)
│   │
│   └── ... otros componentes
│
├── pages/
│   ├── LoginPage.jsx          (Página de login)
│   ├── ListadoPage.jsx        (Listado de pedidos - protegida)
│   ├── ListadoPedidos.jsx     (Variante de listado)
│   ├── DetallePage.jsx        (Detalle de pedido - protegida)
│   └── Resumen.jsx            (Resumen de cupos)
│
├── services/
│   ├── auth.service.js        (Gestión de token en localStorage)
│   ├── api.service.js         (Cliente HTTP con Axios + interceptor de token)
│   ├── api.js                 (Versión anterior)
│   └── pedidosService.js      (Llamadas a endpoints de pedidos)
│
├── hooks/
│   └── useAuth.js             (Custom hook para acceder a AuthContext)
│
├── App.jsx                    (Definición de rutas)
├── main.jsx                   (Punto de entrada)
└── styles.css                 (Estilos globales)
```

## 5. Relaciones de Entidades

```
┌──────────────┐
│   Usuario    │
├──────────────┤
│ id (PK)      │◄─────────┐
│ nombre       │          │
│ email (U)    │          │  1:N
│ passwordHash │          │
│ rol          │          │
│ activo       │          │
└──────────────┘          │
      ▲                  │
      │ 1:N              │
      │                  │
      │         ┌──────────────┐
      │         │   Pedido     │
      │         ├──────────────┤
      │         │ id (PK)      │
      │         │ menuId (FK)  │
      │         │ usuarioId───→│ (a Usuario)
      │         │ fecha        │
      │         │ cantidad     │
      └─────────│ turnoEntrega │
                │ puntoRetiro  │
                │ total        │
                │ estado       │
                │ observ...    │
                └──────────────┘
                      ▲ 1:N
                      │
                      │
                ┌─────────────────┐
                │  Historial      │
                ├─────────────────┤
                │ id (PK)         │
                │ pedidoId (FK)───┘
                │ usuarioId───────→ (a Usuario)
                │ accion          │
                │ fechaHora       │
                │ valorAnterior   │
                │ valorNuevo      │
                └─────────────────┘


┌──────────────┐
│    Menu      │
├──────────────┤
│ id (PK)      │◄─────────┐
│ nombre       │          │
│ descripcion  │          │  1:N
│ fecha        │          │
│ tipo         │          │
│ precio       │          │
│ cupoDiario   │          │
│ activo       │          │
└──────────────┘          │
                          │
                    ┌─────────────┐
                    │   Pedido    │
                    │ menuId──────┘
                    └─────────────┘

PK = Primary Key (Identificador único)
FK = Foreign Key (Clave foránea - referencia a otra tabla)
U  = Unique (Único en la tabla)
1:N = Uno a muchos
```

## 6. Flujo de Creación de Pedido

```
1. USUARIO EN FRONTEND
   ListadoPage.jsx → Completa formulario:
   - Selecciona Menu
   - Ingresa cantidad
   - Selecciona turno
   - Ingresa dirección
   - Click "Crear Pedido"

2. FRONTEND → BACKEND
   POST /api/pedidos
   Body: {
     menuId: 1,
     cantidad: 2,
     turnoEntrega: "almuerzo",
     puntoRetiroODireccion: "Campus Buffet"
   }
   Headers: Authorization: Bearer {token}

3. BACKEND - ROUTE
   routes/pedidos.routes.js
   Verifica middlewares: auth, roles

4. BACKEND - CONTROLLER
   controllers/pedidosController.js.crearPedido()
   
   a) Extrae datos del request
   b) Llama al servicio para calcular total
   c) Crea el pedido en BD

5. BACKEND - SERVICE
   services/totalesService.js.calcularTotalPedido()
   total = cantidad * precio_menu
   = 2 * 4500 = 9000

6. BACKEND - REPOSITORY
   repositories/PedidoRepository.js.create()
   
   Data a insertar:
   {
     menuId: 1,
     usuarioId: <del token>,
     fecha: <hoy>,
     cantidad: 2,
     turnoEntrega: "almuerzo",
     puntoRetiroODireccion: "Campus Buffet",
     total: 9000,
     estado: "pendiente",
     observaciones: null
   }

7. BACKEND - MODEL
   models/Pedido.js
   Sequelize.create(data)
   Genera SQL: INSERT INTO pedidos (...)

8. DATABASE
   data/db.sqlite
   Inserta fila en tabla pedidos
   Retorna pedido creado con ID

9. BACKEND - RESPONSE
   controllers/pedidosController.js
   res.status(201).json({
     message: "Pedido creado",
     data: {
       id: 1,
       menuId: 1,
       usuarioId: 2,
       ...
     }
   })

10. FRONTEND - ACTUALIZA
    - Limpia formulario
    - Recarga lista de pedidos
    - Muestra toast/alert de éxito
    - Usuario ve nuevo pedido en tabla
```

## 7. Roles y Permisos

```
┌─────────────────────────────────────────────┐
│           ROL: usuario                       │
├─────────────────────────────────────────────┤
│ Permisos:                                   │
│ ✓ Ver sus propios pedidos (GET /api/pedidos)│
│ ✓ Crear pedidos (POST /api/pedidos)         │
│ ✗ Editar pedidos de otros                   │
│ ✗ Crear menús                               │
│ ✗ Ver estadísticas administrativas          │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│           ROL: admin                         │
├─────────────────────────────────────────────┤
│ Permisos:                                   │
│ ✓ Ver todos los pedidos                     │
│ ✓ Crear/editar/eliminar pedidos             │
│ ✓ Crear/editar menús                        │
│ ✓ Ver estadísticas de cupos                 │
│ ✓ Registrar historial de cambios            │
└─────────────────────────────────────────────┘

Implementación:
- Backend: middlewares/roles.js → requireRole('admin', 'usuario')
- Ruta GET /api/pedidos → requiere 'admin' o 'usuario'
- Ruta POST /api/pedidos → requiere 'admin'
```

---

Para más detalles, consulta:
- [README.md](../README.md)
- [SETUP.md](../SETUP.md)
- [backend/ESTRUCTURA_BACKEND.md](../backend/ESTRUCTURA_BACKEND.md)
- [frontend/ESTRUCTURA_FRONTEND.md](../frontend/ESTRUCTURA_FRONTEND.md)
