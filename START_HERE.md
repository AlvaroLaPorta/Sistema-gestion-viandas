┌─────────────────────────────────────────────────────────────────┐
│                    🎯 START HERE 🎯                              │
│                   TP Integrador v1.0                             │
│             Backend: Node.js + Express + Sequelize              │
│                Frontend: React + Vite                           │
└─────────────────────────────────────────────────────────────────┘

¿QUÉ DEBO HACER?

┌─────────────────────────────────────────────────────────────────┐
│ OPCIÓN A: Quiero EJECUTAR el proyecto AHORA                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ 1. Lee: SETUP.md (5 minutos)                                    │
│ 2. Ejecuta los comandos (10 minutos)                            │
│ 3. Abre http://localhost:5173 en navegador                      │
│                                                                  │
│ ✅ Listo: El proyecto está funcionando                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ OPCIÓN B: Quiero ENTENDER cómo funciona                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ Lee en orden:                                                    │
│ 1. README.md (5 min) - Visión general                           │
│ 2. ARQUITECTURA.md (15 min) - Diagramas                         │
│ 3. backend/ESTRUCTURA_BACKEND.md (10 min) - Detalles backend    │
│ 4. frontend/ESTRUCTURA_FRONTEND.md (10 min) - Detalles frontend │
│                                                                  │
│ ✅ Listo: Entiendes la arquitectura completa                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ OPCIÓN C: Quiero MODIFICAR el código                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ 1. Ejecuta el proyecto (OPCIÓN A)                               │
│ 2. Busca el archivo en: INDICE.md                               │
│ 3. Entiende el flujo en: ARQUITECTURA.md                        │
│ 4. Modifica el código                                            │
│ 5. El servidor se recarga automáticamente                        │
│                                                                  │
│ ✅ Listo: Tu código está funcionando                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ OPCIÓN D: Quiero DOCUMENTACIÓN completa                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ Tienes 12 documentos disponibles:                               │
│                                                                  │
│ 📘 Introducción:                                                 │
│    • README.md                                                   │
│    • RESUMEN_EJECUTIVO.md                                        │
│                                                                  │
│ 🚀 Ejecución:                                                    │
│    • SETUP.md                                                    │
│    • CONCLUSION.md                                               │
│                                                                  │
│ 🏗️ Arquitectura:                                                 │
│    • ESTRUCTURA_COMPLETA.md                                     │
│    • ARQUITECTURA.md                                            │
│                                                                  │
│ 🗺️ Navegación:                                                   │
│    • INDICE.md                                                   │
│    • MAPA_NAVEGACION.md                                         │
│                                                                  │
│ 🔧 Técnico:                                                      │
│    • backend/ESTRUCTURA_BACKEND.md                              │
│    • backend/ENTIDADES_SCHEMA.md                                │
│    • frontend/ESTRUCTURA_FRONTEND.md                            │
│                                                                  │
│ ✅ Listo: Tienes toda la info que necesitas                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════

📊 ESTRUCTURA DEL PROYECTO

Backend:                          Frontend:
src/models/                       src/components/
├── Usuario.js       ✅           ├── auth/AuthContext.jsx ✅
├── Menu.js          ✅           ├── common/
├── Pedido.js        ✅           │   ├── Navbar.jsx ✅
├── Historial.js     ✅           │   └── ProtectedRoute.jsx ✅
└── index.js         ✅           └── pedidos/
                                      ├── PedidoTable.jsx ✅
src/repositories/                     └── Filtros.jsx ✅
└── PedidoRepository.js ✅
                                  src/pages/
src/services/                       ├── LoginPage.jsx ✅
├── cuposService.js ✅             ├── ListadoPage.jsx ✅
└── totalesService.js ✅           └── DetallePage.jsx ✅

src/controllers/                   src/services/
└── pedidosController.js ✅        ├── auth.service.js ✅
                                   ├── api.service.js ✅
src/middlewares/                   └── pedidosService.js ✅
├── auth.js ✅
├── errorHandler.js ✅             src/hooks/
└── roles.js ✅                     └── useAuth.js ✅

src/routes/
└── pedidos.routes.js ✅           + App.jsx ✅

═══════════════════════════════════════════════════════════════════

✨ CARACTERÍSTICAS

🔐 Autenticación
   └─ JWT Token + LocalStorage

🛣️ Rutas
   └─ Públicas (/login)
   └─ Protegidas (/pedidos, /pedidos/:id)

👥 Roles
   └─ usuario (acceso básico)
   └─ admin (acceso completo)

💾 Persistencia
   └─ SQLite Database
   └─ 4 Entidades

🧮 Cálculos
   └─ Totales automáticos
   └─ Cupos disponibles

📝 Auditoría
   └─ Historial de cambios

═══════════════════════════════════════════════════════════════════

🎯 ENTIDADES (4 OBLIGATORIAS)

┌─────────────────────────────────────────────────────────────────┐
│ 1. USUARIO                                                       │
├─────────────────────────────────────────────────────────────────┤
│ • id, nombre, email, passwordHash, rol, activo                 │
│ • Relaciones: 1:N Pedidos, 1:N Historial                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 2. MENU                                                          │
├─────────────────────────────────────────────────────────────────┤
│ • id, nombre, descripcion, fecha, tipo, precio, cupoDiario,    │
│   activo                                                         │
│ • Relaciones: 1:N Pedidos                                      │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 3. PEDIDO                                                        │
├─────────────────────────────────────────────────────────────────┤
│ • id, menuId, usuarioId, fecha, cantidad, turnoEntrega,        │
│   puntoRetiroODireccion, total, estado, observaciones          │
│ • Relaciones: N:1 Usuario, N:1 Menu, 1:N Historial            │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 4. HISTORIAL                                                     │
├─────────────────────────────────────────────────────────────────┤
│ • id, pedidoId, usuarioId, accion, fechaHora, valorAnterior,  │
│   valorNuevo                                                     │
│ • Relaciones: N:1 Pedido, N:1 Usuario                         │
└─────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════

📖 MAPA DE DOCUMENTOS

                          ┌─────────────────────┐
                          │   START HERE        │ ◄─ TÚ ESTÁS AQUÍ
                          └──────────┬──────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    │                │                │
                    ▼                ▼                ▼
            ┌──────────────┐ ┌──────────────┐ ┌─────────────────┐
            │   SETUP.md   │ │ README.md    │ │ CONCLUSIÓN.md   │
            │ (ejecutar)   │ │ (entender)   │ │ (resumen)       │
            └──────┬───────┘ └──────┬───────┘ └─────────────────┘
                   │                │
                   └────────────────┼────────────────┐
                                    │                │
                         ┌──────────▼────────────┐   │
                         │  ARQUITECTURA.md      │   │
                         │  (diagramas)          │   │
                         └──────────┬────────────┘   │
                                    │                │
                    ┌───────────────┼───────────────┐│
                    │               │               ││
                    ▼               ▼               ▼▼
            ┌──────────────────────┬──────────────────────┐
            │ backend/ESTRUCTURA   │ frontend/ESTRUCTURA  │
            │ BACKEND.md           │ FRONTEND.md          │
            │ (detalles backend)   │ (detalles frontend)  │
            └──────────────────────┴──────────────────────┘
                                    │
                         ┌──────────▼────────────┐
                         │  INDICE.md            │
                         │  (buscar archivos)    │
                         └───────────────────────┘

═══════════════════════════════════════════════════════════════════

🚀 COMANDOS RÁPIDOS

Backend:
  npm install          ← Instalar dependencias
  npm run init-db      ← Crear/sincronizar BD
  npm run seed         ← Cargar datos de prueba
  npm run dev          ← Iniciar (desarrollo)
  npm start            ← Iniciar (producción)
  npm test             ← Ejecutar tests

Frontend:
  npm install          ← Instalar dependencias
  npm run dev          ← Iniciar (desarrollo)
  npm run build        ← Build (producción)
  npm run preview      ← Preview de build

═══════════════════════════════════════════════════════════════════

✅ CHECKLIST RÁPIDO

Ejecutar:
  [ ] Leer SETUP.md
  [ ] npm install en backend/
  [ ] npm run init-db en backend/
  [ ] npm run seed en backend/
  [ ] npm run dev en backend/
  [ ] npm install en frontend/
  [ ] npm run dev en frontend/
  [ ] Abrir http://localhost:5173

Entender:
  [ ] Leer README.md
  [ ] Leer ARQUITECTURA.md
  [ ] Leer backend/ESTRUCTURA_BACKEND.md
  [ ] Leer frontend/ESTRUCTURA_FRONTEND.md

Modificar:
  [ ] Consultar INDICE.md para ubicar archivo
  [ ] Leer ARQUITECTURA.md para entender flujo
  [ ] Modificar código
  [ ] Ver cambios en vivo

═══════════════════════════════════════════════════════════════════

💡 TIPS

• Cada documento tiene una propósito específico
• Los diagramas en ARQUITECTURA.md son muy útiles
• INDICE.md es tu mejor amigo para buscar archivos
• SETUP.md tiene una sección de troubleshooting
• El proyecto está 100% funcional sin cambios

═══════════════════════════════════════════════════════════════════

👉 SIGUIENTE PASO:

Según tu necesidad:

  A. Ejecutar         → Lee SETUP.md
  B. Entender         → Lee ARQUITECTURA.md
  C. Modificar        → Lee INDICE.md
  D. Documentación    → Consulta MAPA_NAVEGACION.md

═══════════════════════════════════════════════════════════════════

¿PREGUNTAS?

  • "¿Dónde está el archivo X?"     → Ve a INDICE.md
  • "¿Cómo funciona el flujo X?"     → Ve a ARQUITECTURA.md
  • "¿Cómo ejecuto esto?"            → Ve a SETUP.md
  • "¿Qué es esto?"                  → Ve a README.md
  • "Resumen rápido"                 → Ve a RESUMEN_EJECUTIVO.md

═══════════════════════════════════════════════════════════════════

📞 DOCUMENTOS PRINCIPALES

 1. README.md                    ← Qué es esto
 2. SETUP.md                     ← Cómo ejecutar
 3. ARQUITECTURA.md              ← Cómo funciona
 4. INDICE.md                    ← Dónde está todo
 5. backend/ESTRUCTURA_BACKEND   ← Detalles técnicos
 6. frontend/ESTRUCTURA_FRONTEND ← Detalles técnicos

═══════════════════════════════════════════════════════════════════

🎉 ¡BIENVENIDO! Elige tu camino arriba ↑

═══════════════════════════════════════════════════════════════════
