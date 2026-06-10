module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Historial',
    {
      pedidoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      accion: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      fechaHora: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      valorAnterior: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      valorNuevo: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },
    {
      tableName: 'historial_pedidos',
      timestamps: false,
    }
  );
};