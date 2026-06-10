module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Pedido',
    {
      cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      total: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0,
      },
      estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pendiente',
      },
    },
    {
      tableName: 'pedidos',
      timestamps: true,
    }
  );
};