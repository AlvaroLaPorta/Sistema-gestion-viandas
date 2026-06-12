const router = require('express').Router();
const menuController = require('../controllers/menu.controller');
const extractJwt = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const asyncHandler = require('../utils/asyncHandler');

router.get('/', extractJwt, asyncHandler(menuController.listarMenus));
router.get('/:id', extractJwt, asyncHandler(menuController.obtenerMenu));
router.post('/', extractJwt, requireRole('admin'), asyncHandler(menuController.crearMenu));
router.put('/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.patch('/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.actualizarMenu));
router.delete('/:id', extractJwt, requireRole('admin'), asyncHandler(menuController.desactivarMenu));

module.exports = router;
