// Middleware de ejemplo para autenticar peticiones. Sustituir por Keycloak o lógica real.

module.exports = function (req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth) {
    return res.status(401).json({ error: 'No autorizado' });
  }
  // Aquí podrías verificar token JWT o delegar a Keycloak
  next();
};
