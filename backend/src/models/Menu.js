const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Menu extends Model {}

Menu.init(
  {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    cupoDiario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 }
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    tipo: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Normal'
    },
    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  },
  {
    sequelize,
    modelName: 'Menu',
    tableName: 'menus'
  }
);

module.exports = Menu;
