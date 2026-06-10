module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Menu',
    {
      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      cuposDisponibles: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      precioUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'menus',
      timestamps: true,
    }
  );
};