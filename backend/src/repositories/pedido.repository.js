const { Op } = require('sequelize');
const { Pedido, Menu, Usuario, Historial } = require('../models');

const include = [
  { model: Menu },
  { model: Usuario, attributes: ['id', 'nombre', 'email', 'rol'] }
];

const includeConHistorial = [
  { model: Menu },
  { model: Usuario, attributes: ['id', 'nombre', 'email', 'rol'] },
  {
    model: Historial,
    include: [{ model: Usuario, attributes: ['id', 'nombre', 'email'] }],
    order: [['createdAt', 'ASC']]
  }
];

const create = (data, options = {}) => Pedido.create(data, options);

const findById = (id, options = {}) => Pedido.findByPk(id, { include: includeConHistorial, ...options });


const findAll = (filters = {}) => {
  const where = {};
  if (filters.usuarioId) where.usuarioId = filters.usuarioId;
  if (filters.estado) where.estado = filters.estado;
  if (filters.menuId) where.menuId = filters.menuId;
  if (filters.fecha) where.fecha = filters.fecha;

  return Pedido.findAll({ where, include, order: [['createdAt', 'DESC']] });
};

const sumCantidadReservada = async (menuId, options = {}) => {
  const total = await Pedido.sum('cantidad', {
    where: {
      menuId,
      estado: { [Op.in]: ['pendiente', 'confirmado'] }
    },
    transaction: options.transaction
  });

  return total || 0;
};

const updateEstado = async (id, estado, options = {}) => {
  const pedido = await Pedido.findByPk(id, options);
  if (!pedido) return null;
  return pedido.update({ estado }, options);
};

module.exports = {
  create,
  findById,
  findAll,
  sumCantidadReservada,
  updateEstado
};
