# Frontend - Estructura del Proyecto

## Directorios

### `/src/components/`
Componentes reutilizables de React.

#### `/src/components/auth/`
- `AuthContext.jsx` - Proveedor de contexto para autenticación
  - Maneja `token`, `isAuthenticated`, `login()`, `logout()`
  - Persiste token en localStorage
  - Proporciona contexto a toda la aplicación

#### `/src/components/common/`
Componentes compartidos por toda la app.
- `Navbar.jsx` - Barra de navegación
  - Muestra usuario conectado
  - Links a secciones principales
  - Botón de logout
- `ProtectedRoute.jsx` - HOC para rutas protegidas
  - Valida que haya sesión activa
  - Redirige a login si no hay token

#### `/src/components/pedidos/`
Componentes específicos del dominio Pedidos.
- `PedidoTable.jsx` - Tabla de pedidos
  - Muestra lista de pedidos
  - Permite navegar a detalles
- `Filtros.jsx` - Componentes de filtrado
  - Filtro por estado (pendiente, confirmado, entregado, cancelado)
  - Filtro por fecha
  - Filtro por usuario

### `/src/pages/`
Páginas/vistas completas.
- `LoginPage.jsx` - Página de login
  - Formulario de autenticación
  - Valida credenciales contra backend
  - Guarda token en contexto
- `ListadoPage.jsx` - Página principal de listado de pedidos
  - Integra PedidoTable y Filtros
  - Muestra resumen de cupos
- `ListadoPedidos.jsx` - Variante de listado (puede consolidarse)
- `DetallePage.jsx` - Detalle de un pedido específico
  - Muestra información completa del pedido
  - Permite editar estado
  - Muestra historial de cambios
- `Resumen.jsx` - Página de resumen de cupos
  - Cupos disponibles vs ocupados
  - Estadísticas de pedidos

### `/src/services/`
Servicios HTTP y de lógica compartida.

- `api.service.js` - Cliente HTTP con Axios configurado
  - Base URL apuntando a `/api` del backend
  - Interceptor que agrega Authorization header
  - Interceptor de errores (opcional)

- `auth.service.js` - Servicios de autenticación
  - `getToken()` - Lee token de localStorage
  - `saveToken(token)` - Guarda token en localStorage
  - `clearToken()` - Elimina token de localStorage
  - Funciones para login/logout contra backend

- `api.js` - Versión anterior (puede eliminarse o consolidarse)
- `pedidosService.js` - Servicios específicos de pedidos
  - `listarPedidos()` - GET /api/pedidos
  - `crearPedido(data)` - POST /api/pedidos
  - `obtenerPedido(id)` - GET /api/pedidos/:id
  - `actualizarPedido(id, data)` - PUT/PATCH /api/pedidos/:id
  - `cancelarPedido(id)` - DELETE /api/pedidos/:id

### `/src/hooks/`
Custom Hooks de React.

- `useAuth.js` - Hook para acceder al contexto de autenticación
  - Uso: `const { token, isAuthenticated, login, logout } = useAuth()`
  - Valida que esté dentro de AuthProvider
  - Reutilizable en cualquier componente

## Configuración

### Archivo principal
- `main.jsx` - Punto de entrada (ReactDOM.render)
- `App.jsx` - Componente raíz con rutas
  - Define estructura de rutas (login, protegidas, comodín)
  - Envuelve app con AuthProvider

### Variables de entorno (`.env`)
```
VITE_API_URL=http://localhost:3000/api
```

### `vite.config.js`
- Configuración del servidor de desarrollo
- Proxy para desarrollo (optional)

## Rutas

```
/login              → LoginPage (sin autenticación)
/                   → Redirige a /pedidos
/pedidos            → ListadoPage (requiere autenticación)
/pedidos/:pedidoId  → DetallePage (requiere autenticación)
/*                  → Redirige a /pedidos (comodín)
```

## Flujo de Autenticación

1. Usuario accede a `/`
2. Si no hay token → Redirige a `/login`
3. En LoginPage → Usuario ingresa credenciales
4. Se llama a backend para validar
5. Backend retorna token JWT
6. `AuthContext.login(token)` → Guarda en localStorage
7. Usuario redirigido a `/pedidos`
8. Navbar muestra usuario conectado

## Flujo de una Petición a API

1. Componente llama `pedidosService.listarPedidos()`
2. Servicio usa `api.service.js` (Axios)
3. Interceptor agrega `Authorization: Bearer {token}`
4. Petición va a backend
5. Backend valida JWT y roles
6. Retorna datos o error
7. Componente maneja respuesta

## Uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview
```

## Estructura de Componentes Típica

```jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import * as pedidosService from '../services/pedidosService';

export default function MiComponente() {
  const { token } = useAuth(); // Acceder a contexto
  const [pedidos, setPedidos] = useState([]);
  
  useEffect(() => {
    // Llamar a servicio
    pedidosService.listarPedidos()
      .then(data => setPedidos(data))
      .catch(error => console.error(error));
  }, []);
  
  return (
    <div>
      {pedidos.map(p => <div key={p.id}>{p.nombre}</div>)}
    </div>
  );
}
```
