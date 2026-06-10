const { Router } = require('express');
const pedidosRoutes = require('./pedidos.routes');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/pedidos', pedidosRoutes);

module.exports = router;