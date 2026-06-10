# To-Do List: Proyecto Gestión de Viandas

Este documento detalla las funcionalidades faltantes y las correcciones necesarias basándose en los requisitos del **Enunciado.pdf** y el estado actual del proyecto.

## Testing ✅ (COMPLETADO)

### Pruebas Implementadas (22/22 - 100%)
- [x] **Login correcto e inválido**: Tests de autenticación con credenciales válidas e inválidas
- [x] **Listado de pedidos con y sin filtros**: GET /api/pedidos para usuario y admin
- [x] **Detalle de pedido existente e inexistente**: GET /api/pedidos/:id con validaciones
- [x] **Creación válida de pedido**: POST /api/pedidos con cantidad y cupo válidos
- [x] **Creación inválida por cantidad inválida**: Rechazo de cantidad 0, negativa o no numérica
- [x] **Creación inválida por cupo insuficiente**: Validación de cupo diario
- [x] **Acceso sin JWT a ruta protegida**: Middleware de autenticación en todas las rutas
- [x] **Acceso de usuario a acción solo para admin**: Validación de roles (403 Forbidden)
- [x] **Edición inválida**: Validación de estados y pedidos inexistentes
- [x] **Transición de estado**: Estados válidos y cambios permitidos

**Documentación**: Ver [backend/TESTING.md](backend/TESTING.md) para detalles completos.

**Ejecución**: `npm test` (22 tests, 100% pasando)

---

## Backend ⚙️

### Por Codear (Funcionalidades Faltantes)
- [ ] **Validación de fechas en Pedidos**: El backend no verifica que la fecha del pedido coincida con la fecha del menú seleccionado (un menú es para una fecha específica).
- [ ] **Middleware de Registro de Historial**: Actualmente, el historial se crea manualmente en el servicio. Se recomienda un middleware o hooks de Sequelize para automatizar el registro de acciones (Creación, Cambio de Estado, etc.) y asegurar que siempre se capture quién realizó el cambio.
- [ ] **Endpoints de Gestión de Menús (Admin)**: Falta implementar el CRUD completo de menús para el administrador (Crear, Editar, Eliminar/Desactivar) accesible vía API.
- [ ] **Paginación**: El enunciado sugiere manejo de grandes volúmenes de datos. Los endpoints `GET /api/pedidos` y `GET /api/menus` deberían soportar `limit` y `offset`.

### Por Corregir (Mejoras y Bugs)
- [ ] **Validación de Datos (Joi/Zod)**: Implementar validación de esquemas para los cuerpos de las peticiones (POST/PATCH) para asegurar integridad de datos (ej: cantidades negativas, emails inválidos).
- [ ] **Manejo de Transacciones**: Revisar si todas las operaciones que involucran múltiples tablas (Pedido + Historial) están debidamente envueltas en transacciones de Sequelize.
- [ ] **Documentación de API**: Generar un archivo (ej: Swagger o `api.http`) que documente todos los endpoints disponibles.

---

## Frontend 🎨

### Por Codear (Funcionalidades Faltantes)
- [ ] **Dashboard de Administración de Menús**: Falta una interfaz para que el administrador pueda cargar nuevos menús, editar los existentes o desactivarlos.
- [ ] **Visualización del Historial**: En la página de detalle del pedido (`DetallePage.jsx`), no se muestra la lista de cambios realizados (quién cambió el estado y cuándo), lo cual es un requisito de auditoría del enunciado.
- [ ] **Filtros Avanzados**:
    - [ ] Filtro por **Usuario** (para el Admin).
    - [ ] Filtro por **Menú** específico.
- [ ] **Feedback de Carga (Skeletons)**: Mejorar la experiencia de usuario durante el `loading` de las tablas y detalles.

### Por Corregir (Mejoras y Bugs)
- [ ] **Validación en Formularios**: Agregar validaciones en el frontend (ej: no permitir enviar pedidos con cantidad 0 o menú vacío antes de disparar la petición).
- [ ] **Responsive Design**: Verificar y ajustar la tabla de pedidos y los paneles en dispositivos móviles (actualmente usa clases CSS básicas).
- [ ] **Persistencia de Sesión**: Asegurar que al refrescar la página (`F5`), el estado de autenticación se recupere correctamente desde `localStorage` sin perder el contexto.
- [ ] **Manejo de Errores Visual**: Mejorar las notificaciones de error (`toast` o alertas más visibles) en lugar de simples párrafos de texto.
