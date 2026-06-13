const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Pedido extends Model {}

Pedido.init(
  {
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    estado: {
      type: DataTypes.ENUM('pendiente', 'confirmado', 'cancelado', 'entregado'),
      allowNull: false,
      defaultValue: 'pendiente'
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    puntoEntrega: {
      type: DataTypes.STRING,
      allowNull: true
    },
    turno: {
      type: DataTypes.ENUM('mañana', 'tarde', 'noche'),
      allowNull: true
    },
    observaciones: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'Pedido',
    tableName: 'pedidos'
  }
);

module.exports = Pedido;
