const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarioRepository = require('../repositories/usuario.repository');
const AppError = require('../utils/AppError');

const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email y password son obligatorios', 400);
  }

  const usuario = await usuarioRepository.findByEmail(email);
  if (!usuario ) {
    throw new AppError('Credenciales invalidas', 401);
  }

  const passwordOk = await bcrypt.compare(password, usuario.passwordHash);
  if (!passwordOk) {
       throw new AppError('Credenciales invalidas', 401);
  }

  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  };
};

module.exports = {
  login
};
