const authService = require('../services/auth.service');
const jwt = require('jsonwebtoken');
const usuarioRepository = require('../repositories/usuario.repository');

const register = async (req, res) => {
  const usuario = await authService.registrar(req.body);
  res.status(201).json({ message: 'Usuario registrado correctamente' });
};

const login = async (req, res) => {
  const { accessToken, refreshToken, usuario } = await authService.login(req.body);

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'Strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 días
  });

  res.json({ accessToken, usuario });
};

const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token no encontrado' });
  }

  jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'secret_refresh_fallback', async (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Refresh token inválido' });
    }

    const usuario = await usuarioRepository.findById(decoded.id);
    if (!usuario) {
      return res.status(403).json({ message: 'Usuario no encontrado' });
    }

    const nuevoAccessToken = jwt.sign(
      { id: usuario.id, rol: usuario.rol, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
    );

    res.json({ accessToken: nuevoAccessToken });
  });
};

const logout = async (req, res) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: true,
    sameSite: 'Strict'
  });
  res.json({ message: 'Sesión cerrada' });
};

module.exports = {
  register,
  login,
  refresh,
  logout
};
