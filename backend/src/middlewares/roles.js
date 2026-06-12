function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const role = req.user?.rol;

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ error: 'No tenés permisos para acceder a este recurso' });
    }

    return next();
  };
}

module.exports = { requireRole };