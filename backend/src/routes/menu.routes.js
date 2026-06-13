const router = require('express').Router();
const menuController = require('../controllers/menu.controller');
const extractJwt = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const asyncHandler = require('../utils/asyncHandler');

router.get('/listar-menus', extractJwt, asyncHandler(menuController.listarMenus));
router.get('/obtener-menu/:id', extractJwt, asyncHandler(menuController.obtenerMenu));
router.post('/crear-menu-vianda', extractJwt, requireRole('admin'), asyncHandler(menuController.crearMenu));
router.put('/actualizar-menu-completo/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.patch('/actualizar-menu-parcial/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.delete('/desactivar-menu-vianda/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.desactivarMenu));

module.exports = router;
