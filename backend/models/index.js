const { DataTypes } = require('sequelize');
const { sequelize } = require('../db');
const defineUsuario = require('./Usuario');
const defineMenu = require('./Menu');

const Usuario = defineUsuario(sequelize, DataTypes);
const Menu = defineMenu(sequelize, DataTypes);

module.exports = {
  sequelize,
  Usuario,
  Menu,
};