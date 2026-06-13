const router = require('express').Router();
const authRoutes = require('./auth.routes');
const menuRoutes = require('./menu.routes');
const pedidoRoutes = require('./pedido.routes');
const usuarioRoutes = require('./usuario.routes');

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/autenticacion', authRoutes);
router.use('/catalogo-de-viandas', menuRoutes);
router.use('/pedidos-de-viandas', pedidoRoutes);
router.use('/usuarios-del-sistema', usuarioRoutes);

module.exports = router;

