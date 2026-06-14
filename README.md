# Sistema de Gestión de Viandas

Este proyecto es una aplicación full-stack para la gestión de viandas diarias, permitiendo a los usuarios realizar pedidos y a los administradores gestionar el catálogo y visualizar resúmenes de ventas.

## 🚀 Instrucciones de Ejecución

### Requisitos Previos
- Node.js (v18 o superior recomendado)
- npm o yarn

### Configuración del Backend
1. Navega a la carpeta del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea el archivo `.env` copiando el ejemplo:
   ```bash
   cp .env.example .env
   ```
   *Nota: Asegúrate de que `PORT` sea 3001 o el puerto que prefieras.*
4. Inicializa la base de datos y carga datos de prueba:
   ```bash
   npm run seed
   ```
5. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### Configuración del Frontend
1. Navega a la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea el archivo `.env` copiando el ejemplo:
   ```bash
   cp .env.example .env
   ```
   *Nota: Verifica que `VITE_API_URL` coincida con la URL del backend (ej: `http://localhost:3001/api`).*
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

---

## 👥 Usuarios de Prueba

El sistema viene precargado con los siguientes usuarios (vía `npm run seed`):

| Rol | Email | Password |
| :--- | :--- | :--- |
| **Administrador** | `admin@viandas.com` | `admin123` |
| **Usuario Regular** | `ana@viandas.com` | `usuario123` |
| **Usuario Regular** | `bruno@viandas.com` | `usuario123` |

---

## 🛣️ Endpoints Principales (API)

La API base es `/api`. Los endpoints requieren token JWT (excepto login/registro).

### Autenticación
- `POST /autenticacion/registrar-usuario`: Registro de nuevos usuarios.
- `POST /autenticacion/iniciar-sesion`: Login y obtención de token.

### Catálogo de Viandas
- `GET /catalogo-de-viandas/listar-menus`: Lista menús activos.
- `POST /catalogo-de-viandas/crear-menu-vianda`: (Admin) Crea un nuevo menú.
- `PUT /catalogo-de-viandas/actualizar-menu-completo/:id`: (Admin) Edición total.

### Pedidos
- `GET /pedidos-de-viandas/listar-pedidos`: Pedidos del usuario (o todos si es Admin).
- `POST /pedidos-de-viandas/crear-nuevo-pedido`: Crea una reserva de vianda.
- `GET /pedidos-de-viandas/resumen-administrativo`: (Admin) Métricas y cupos.

---

## 🌐 Rutas Frontend

| Ruta | Acceso | Descripción |
| :--- | :--- | :--- |
| `/login` | Público | Pantalla de acceso. |
| `/registro` | Público | Creación de cuenta. |
| `/pedidos` | Protegido | Listado de pedidos del usuario. |
| `/pedidos/:id` | Protegido | Detalle de un pedido específico. |
| `/admin/menus` | Admin | Gestión del catálogo de viandas. |
| `/admin/resumen` | Admin | Panel de control y métricas de ventas. |
| `/configuracion`| Protegido | Ajustes de perfil (Tema oscuro/claro). |

---

## 📊 Cálculo de Cupo Disponible

El sistema garantiza que no se supere la capacidad de producción diaria mediante la siguiente lógica:

**Cupo Disponible = Cupo Diario Total - (Pedidos Pendientes + Confirmados + Entregados)**

- Solo los pedidos en estado `cancelado` liberan cupo.
- Al intentar crear o actualizar un pedido, el sistema verifica transaccionalmente que exista cupo suficiente.
- El administrador no puede reducir el cupo diario de un menú por debajo de la cantidad que ya ha sido reservada.

---

## 🔐 JWT, Roles y Permisos

### Autenticación (JWT)
- Se utiliza **JSON Web Tokens** para manejar sesiones sin estado.
- Tras el login exitoso, el servidor emite un token que el cliente debe incluir en el header `Authorization: Bearer <token>` para todas las rutas protegidas.

### Roles y Permisos
1. **Admin:**
   - Acceso total a la gestión de menús (CRUD).
   - Visualización de pedidos de todos los usuarios.
   - Acceso al dashboard de métricas administrativas.
   - Puede cambiar el estado de cualquier pedido a cualquier estado válido.
2. **Usuario:**
   - Solo puede ver y realizar pedidos del catálogo activo.
   - Solo puede visualizar y editar sus propios pedidos.
   - **Limitación de estado:** Solo puede `cancelar` sus pedidos pendientes/confirmados; no puede auto-confirmarlos ni marcarlos como entregados.

---

## 🧪 Pruebas

Para ejecutar la suite de pruebas automatizadas (Jest):

```bash
cd backend
npm test
```

---

## ⚠️ Limitaciones Conocidas

1. **Plazo de Pedido:** No se permiten pedidos ni modificaciones después de las 12:00 PM del día anterior a la fecha del menú.
2. **Edición de Menús:** No se puede cambiar la fecha de un menú si ya existen pedidos asociados a esa fecha para mantener la integridad de los datos.
3. **Pedidos Entregados:** Una vez que un pedido se marca como `entregado`, no admite más modificaciones de ningún tipo.
4. **Persistencia:** En el entorno actual se utiliza SQLite. Si se elimina el archivo `data/db.sqlite`, se perderán los datos (requiere ejecutar `npm run seed` nuevamente).
