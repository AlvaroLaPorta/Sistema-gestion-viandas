const { Router } = require('express');
const pedidosController = require('../controllers/pedidosController');
const authJwt = require('../middlewares/auth');
const { requireRole } = require('../middlewares/roles');

const router = Router();

router.get('/', authJwt, requireRole('admin', 'usuario'), pedidosController.listarPedidos);
router.post('/', authJwt, requireRole('admin'), pedidosController.crearPedido);
router.get('/resumen', authJwt, requireRole('admin', 'usuario'), pedidosController.resumenPedidos);

module.exports = router;