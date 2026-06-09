module.exports = function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  next();
};