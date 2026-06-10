const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Menu = require('./Menu');
const Pedido = require('./Pedido');
const Historial = require('./Historial');

Usuario.hasMany(Pedido, { foreignKey: 'usuarioId' });
Pedido.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Menu.hasMany(Pedido, { foreignKey: 'menuId' });
Pedido.belongsTo(Menu, { foreignKey: 'menuId' });

Usuario.hasMany(Historial, { foreignKey: 'usuarioId' });
Historial.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Pedido.hasMany(Historial, { foreignKey: 'pedidoId' });
Historial.belongsTo(Pedido, { foreignKey: 'pedidoId' });

module.exports = {
  sequelize,
  Usuario,
  Menu,
  Pedido,
  Historial
};
