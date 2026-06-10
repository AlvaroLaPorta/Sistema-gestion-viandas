const { DataTypes } = require('sequelize');
const { sequelize } = require('../db');
const defineUsuario = require('./Usuario');
const defineMenu = require('./Menu');
const definePedido = require('./Pedido');
const defineHistorial = require('./Historial');

const Usuario = defineUsuario(sequelize, DataTypes);
const Menu = defineMenu(sequelize, DataTypes);
const Pedido = definePedido(sequelize, DataTypes);
const Historial = defineHistorial(sequelize, DataTypes);

// Relaciones de Pedido
Usuario.hasMany(Pedido, { foreignKey: 'usuarioId' });
Menu.hasMany(Pedido, { foreignKey: 'menuId' });
Pedido.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Pedido.belongsTo(Menu, { foreignKey: 'menuId' });

// Relaciones de HistorialPedido
Usuario.hasMany(Historial, { foreignKey: 'usuarioId' });
Pedido.hasMany(Historial, { foreignKey: 'pedidoId' });
Historial.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Historial.belongsTo(Pedido, { foreignKey: 'pedidoId' });

module.exports = {
  sequelize,
  Usuario,
  Menu,
  Pedido,
  Historial,
};