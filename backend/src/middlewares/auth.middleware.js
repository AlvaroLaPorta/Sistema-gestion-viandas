const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

const extractJwt = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Token requerido', 401));
  }

  try {
    const token = authHeader.replace('Bearer ', '');
    req.usuario = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    return next();
  } catch (error) {
    return next(new AppError('Token invalido o expirado', 401));
  }
};

module.exports = extractJwt;
