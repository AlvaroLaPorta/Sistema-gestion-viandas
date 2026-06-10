const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const asyncHandler = require('../utils/asyncHandler');

router.post('/login', asyncHandler(authController.login));

module.exports = router;
