const router = require('express').Router();
const pedidoController = require('../controllers/pedido.controller');
const extractJwt = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const asyncHandler = require('../utils/asyncHandler');
const { validateCreatePedido, validateChangePedidoEstado, validateUpdatePedido, handleValidationErrors } = require('../validators/pedido.validators');

router.get('/listar-pedidos', extractJwt, asyncHandler(pedidoController.listar));
router.get('/resumen-administrativo', extractJwt, requireRole('admin'), asyncHandler(pedidoController.obtenerResumen));
router.get('/detalle-pedido/:id', extractJwt, asyncHandler(pedidoController.obtener));
router.post('/crear-nuevo-pedido', extractJwt, requireRole('usuario', 'admin'), validateCreatePedido, handleValidationErrors, asyncHandler(pedidoController.crear));
router.patch('/actualizar-pedido/:id', extractJwt, requireRole('usuario', 'admin'), validateUpdatePedido, handleValidationErrors, asyncHandler(pedidoController.actualizar));
router.patch('/cambiar-estado-del-pedido/:id', extractJwt, requireRole('usuario', 'admin'), validateChangePedidoEstado, handleValidationErrors, asyncHandler(pedidoController.cambiarEstadoPedido));

module.exports = router;
