# 🚀 Guía de Setup - TP Integrador

Instrucciones completas para ejecutar el proyecto desde cero.

## Requisitos Previos

- **Node.js** 16+ (verificar: `node --version`)
- **npm** 8+ (verificar: `npm --version`)
- **Git** (opcional, para clonar)

## 1️⃣ Backend - Setup Inicial

### Paso 1: Navegar a la carpeta backend

```bash
cd tp-integrador/backend
```

### Paso 2: Instalar dependencias

```bash
npm install
```

Esto instala:
- `express` - Framework web
- `sequelize` - ORM
- `sqlite3` - Driver de BD
- `cors` - CORS para frontend
- `dotenv` - Variables de entorno
- `nodemon` - Auto-reload en desarrollo
- `jest` + `supertest` - Testing

### Paso 3: Crear archivo `.env` (opcional)

```bash
# Windows PowerShell
echo "PORT=3000`nSQLITE_STORAGE=./data/db.sqlite" > .env

# Linux/Mac
echo "PORT=3000
SQLITE_STORAGE=./data/db.sqlite" > .env
```

**Nota:** Si no creas `.env`, usa los valores por defecto de `.env.example`

### Paso 4: Inicializar la base de datos

```bash
npm run init-db
```

Esto:
- Crea el directorio `data/` si no existe
- Sincroniza los modelos con SQLite
- Crea las tablas (usuarios, menus, pedidos, historial_pedidos)

### Paso 5: Cargar datos de prueba (seed)

```bash
npm run seed
```

Esto carga:
- 2 usuarios de prueba (admin, usuario)
- 2 menús de prueba
- Datos base para testing

### Paso 6: Iniciar el servidor

**Desarrollo (con auto-reload):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

✅ **Servidor activo en:** `http://localhost:3000`

**Verificar:**
```bash
curl http://localhost:3000
# Debe retornar: {"ok":true,"service":"tp-integrador-backend"}
```

## 2️⃣ Frontend - Setup Inicial

### Paso 1: Abrir nueva terminal y navegar a frontend

```bash
cd tp-integrador/frontend
```

### Paso 2: Instalar dependencias

```bash
npm install
```

Esto instala:
- `react` - UI library
- `vite` - Build tool
- `react-router-dom` - Routing
- `axios` - HTTP client

### Paso 3: Crear archivo `.env` (opcional)

```bash
# Windows PowerShell
echo "VITE_API_URL=http://localhost:3000/api" > .env

# Linux/Mac
echo "VITE_API_URL=http://localhost:3000/api" > .env
```

**Nota:** Si no creas `.env`, usa los valores por defecto de `.env.example`

### Paso 4: Iniciar el servidor de desarrollo

```bash
npm run dev
```

Salida típica:
```
VITE v4.x.x built in 0.30s

➜  Local:   http://localhost:5173/
➜  press h to show help
```

✅ **App activa en:** `http://localhost:5173`

## 3️⃣ Verificar que funciona todo

### Paso 1: Abrir app en navegador

Acceder a `http://localhost:5173` en el navegador

### Paso 2: Ver login

Deberías ver la página de login

### Paso 3: Credenciales de prueba

```
Email: admin@demo.com
Password: (cualquiera, el backend de prueba acepta cualquier contraseña)

O

Email: usuario@demo.com
Password: (cualquiera)
```

**Nota:** El backend de prueba no valida contraseñas reales. En producción, usar bcrypt.

### Paso 4: Ver listado de pedidos

Después de login, accedes a `/pedidos` con:
- Tabla de pedidos
- Filtros disponibles
- Botón para crear nuevo pedido

## 4️⃣ Estructura de Carpetas Creadas

```
tp-integrador/
├── backend/
│   ├── data/
│   │   ├── .gitkeep
│   │   └── db.sqlite          ← Base de datos (creada por npm run init-db)
│   ├── node_modules/          ← Dependencias (npm install)
│   ├── src/
│   │   ├── models/
│   │   │   ├── Usuario.js     ✓ ACTUALIZADO
│   │   │   ├── Menu.js        ✓ ACTUALIZADO
│   │   │   ├── Pedido.js      ✓ ACTUALIZADO
│   │   │   ├── Historial.js   ✓ ACTUALIZADO
│   │   │   └── index.js       ✓ ACTUALIZADO
│   │   ├── repositories/
│   │   │   └── PedidoRepository.js
│   │   ├── services/
│   │   │   ├── cuposService.js
│   │   │   ├── totalesService.js
│   │   │   └── index.js
│   │   ├── controllers/
│   │   │   ├── pedidosController.js
│   │   │   └── index.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── roles.js
│   │   ├── routes/
│   │   │   ├── pedidos.routes.js
│   │   │   └── index.js
│   │   ├── scripts/
│   │   │   ├── init-db.js
│   │   │   └── seed.js
│   │   ├── app.js
│   │   ├── db.js
│   │   └── index.js
│   ├── tests/
│   │   └── app.test.js
│   ├── package.json
│   ├── .env                   ← Crear manualmente (opcional)
│   └── .env.example
│
├── frontend/
│   ├── node_modules/          ← Dependencias (npm install)
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   └── AuthContext.jsx
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── pedidos/
│   │   │   │   ├── PedidoTable.jsx
│   │   │   │   └── Filtros.jsx
│   │   │   └── ... otros
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ListadoPage.jsx
│   │   │   └── DetallePage.jsx
│   │   ├── services/
│   │   │   ├── auth.service.js
│   │   │   ├── api.service.js
│   │   │   └── pedidosService.js
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   ├── vite.config.js
│   ├── .env                   ← Crear manualmente (opcional)
│   └── .env.example
│
├── ESTRUCTURA_COMPLETA.md
├── ENTIDADES_SCHEMA.md
├── ESTRUCTURA_BACKEND.md
├── ESTRUCTURA_FRONTEND.md
├── README.md
└── SETUP.md                   ← Este archivo
```

## 5️⃣ Scripts Disponibles

### Backend

```bash
npm start          # Iniciar producción
npm run dev        # Iniciar desarrollo (con nodemon, auto-reload)
npm run test       # Ejecutar pruebas Jest
npm run init-db    # Sincronizar BD con modelos
npm run seed       # Cargar datos de prueba
```

### Frontend

```bash
npm run dev        # Iniciar servidor de desarrollo
npm run build      # Build para producción (dist/)
npm run preview    # Preview del build
```

## 6️⃣ Troubleshooting

### Backend: Error "port already in use"

```bash
# Encontrar proceso en puerto 3000 y matarlo
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -i :3000
kill -9 <PID>
```

### Frontend: Error "Cannot find module 'react'"

```bash
npm install
```

### BD: Error "SQLITE_CANTOPEN"

Asegurar que:
1. El directorio `backend/data/` existe
2. Ejecutaste `npm run init-db`
3. Tienes permisos de escritura en `backend/data/`

### API: Error "401 Unauthorized"

- El token JWT expiró o no está en localStorage
- Hacer logout y login nuevamente
- Verificar que `auth.service.js` está guardando el token correctamente

## 7️⃣ URLs Importantes

| Servicio | URL |
|----------|-----|
| Frontend (app React) | `http://localhost:5173` |
| Backend (API) | `http://localhost:3000` |
| API Health | `http://localhost:3000/api/health` |
| API Pedidos | `http://localhost:3000/api/pedidos` |

## 8️⃣ Próximos Pasos

1. **Explorar la codebase:**
   - Revisar `backend/ESTRUCTURA_BACKEND.md`
   - Revisar `frontend/ESTRUCTURA_FRONTEND.md`

2. **Crear nuevas rutas:**
   - Agregar endpoint en `src/routes/`
   - Crear controlador en `src/controllers/`
   - Usar repositorio en `src/repositories/`

3. **Crear nuevas páginas:**
   - Agregar página en `frontend/src/pages/`
   - Agregar ruta en `App.jsx`
   - Usar servicio en `frontend/src/services/`

4. **Testing:**
   - Escribir tests en `backend/tests/`
   - Ejecutar: `npm test`

## ✅ Checklist Final

- [ ] Node.js y npm instalados
- [ ] Backend instalado y corriendo en `:3000`
- [ ] Frontend instalado y corriendo en `:5173`
- [ ] Base de datos inicializada (`db.sqlite` en `backend/data/`)
- [ ] Datos de prueba cargados
- [ ] App abierta en navegador
- [ ] Login funciona
- [ ] Listado de pedidos visible

---

¡Listo! Ya tienes el proyecto funcionando. 🎉

Para más información, consulta:
- [README.md](./README.md)
- [ESTRUCTURA_COMPLETA.md](./ESTRUCTURA_COMPLETA.md)
- [backend/ESTRUCTURA_BACKEND.md](./backend/ESTRUCTURA_BACKEND.md)
- [frontend/ESTRUCTURA_FRONTEND.md](./frontend/ESTRUCTURA_FRONTEND.md)
