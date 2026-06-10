const router = require('express').Router();
const authRoutes = require('./auth.routes');
const menuRoutes = require('./menu.routes');
const pedidoRoutes = require('./pedido.routes');

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/auth', authRoutes);
router.use('/menus', menuRoutes);
router.use('/pedidos', pedidoRoutes);

module.exports = router;
