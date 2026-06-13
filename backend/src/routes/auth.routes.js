const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const asyncHandler = require('../utils/asyncHandler');

router.post('/registrar-usuario', asyncHandler(authController.register));
router.post('/iniciar-sesion', asyncHandler(authController.login));
router.post('/refrescar-token', asyncHandler(authController.refresh));
router.post('/cerrar-sesion', asyncHandler(authController.logout));

module.exports = router;
