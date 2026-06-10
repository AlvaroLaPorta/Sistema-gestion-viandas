module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Pedido',
    {
      menuId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      turnoEntrega: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      puntoRetiroODireccion: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      total: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pendiente',
      },
      observaciones: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'pedidos',
      timestamps: false,
    }
  );
};