const AppError = require('../utils/AppError');

const requireRole = (...roles) => (req, res, next) => {
  if (!req.usuario || !roles.includes(req.usuario.rol)) {
    return next(new AppError('No tiene permisos para realizar esta accion', 403));
  }
  return next();
};

module.exports = requireRole;
