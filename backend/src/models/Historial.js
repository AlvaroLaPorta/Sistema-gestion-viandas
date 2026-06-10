const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Historial extends Model {}

Historial.init(
  {
    accion: {
      type: DataTypes.STRING,
      allowNull: false
    },
    detalle: {
      type: DataTypes.TEXT,
      allowNull: false
    },
  
    fechaCambio: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    modelName: 'Historial',
    tableName: 'historiales'
  }
);

module.exports = Historial;
