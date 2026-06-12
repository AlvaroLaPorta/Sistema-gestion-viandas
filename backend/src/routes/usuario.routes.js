const router = require('express').Router();
const usuarioRepository = require('../repositories/usuario.repository');
const extractJwt = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/usuarios — solo admin, devuelve lista sin passwordHash
router.get(
  '/',
  extractJwt,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const usuarios = await usuarioRepository.findAll();
    res.json(usuarios);
  })
);

module.exports = router;
