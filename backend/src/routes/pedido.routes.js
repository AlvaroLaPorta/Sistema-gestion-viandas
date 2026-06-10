const router = require('express').Router();
const pedidoController = require('../controllers/pedido.controller');
const extractJwt = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const asyncHandler = require('../utils/asyncHandler');

router.get('/', extractJwt, asyncHandler(pedidoController.listar));
router.get('/:id', extractJwt, asyncHandler(pedidoController.obtener));
router.post('/', extractJwt, requireRole('usuario', 'admin'), asyncHandler(pedidoController.crear));
router.patch('/:id/estado', extractJwt, requireRole('admin'), asyncHandler(pedidoController.cambiarEstadoPedido));

module.exports = router;
