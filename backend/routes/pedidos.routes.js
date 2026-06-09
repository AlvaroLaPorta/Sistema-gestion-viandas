const { Router } = require('express');
const pedidosController = require('../controllers/pedidosController');

const router = Router();

router.get('/', pedidosController.listarPedidos);
router.post('/', pedidosController.crearPedido);
router.get('/resumen', pedidosController.resumenPedidos);

module.exports = router;