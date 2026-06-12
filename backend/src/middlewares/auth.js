function authJwt(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token JWT requerido' });
  }

  req.user = {
    id: null,
    rol: req.headers['x-user-role'] || 'usuario',
  };

  return next();
}

module.exports = authJwt;