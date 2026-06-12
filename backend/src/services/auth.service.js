const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarioRepository = require('../repositories/usuario.repository');
const AppError = require('../utils/AppError');

const registrar = async ({ nombre, email, password }) => {
  if (!nombre || !email || !password) {
    throw new AppError('Faltan campos obligatorios', 400);
  }

  const existente = await usuarioRepository.findByEmail(email);
  if (existente) {
    throw new AppError('El usuario ya existe', 400);
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  const usuario = await usuarioRepository.create({
    nombre,
    email,
    passwordHash
  });

  return usuario;
};

const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email y password son obligatorios', 400);
  }

  const usuario = await usuarioRepository.findByEmail(email);
  if (!usuario) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const esValida = await bcrypt.compare(password, usuario.passwordHash);
  if (!esValida) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const accessToken = jwt.sign(
    { id: usuario.id, rol: usuario.rol, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
  );

  const refreshToken = jwt.sign(
    { id: usuario.id },
    process.env.JWT_REFRESH_SECRET || 'secret_refresh_fallback',
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );

  return {
    accessToken,
    refreshToken,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  };
};

module.exports = {
  registrar,
  login
};
