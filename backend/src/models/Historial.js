module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Historial',
    {
      accion: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      detalle: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      tableName: 'historiales',
      timestamps: true,
    }
  );
};