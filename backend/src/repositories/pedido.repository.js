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
  const { limit, offset, ...rest } = filters;
  const where = {};
  if (rest.usuarioId) where.usuarioId = rest.usuarioId;
  if (rest.estado)    where.estado    = rest.estado;
  if (rest.menuId)    where.menuId    = rest.menuId;
  if (rest.fecha)     where.fecha     = rest.fecha;

  const validLimit  = Math.min(parseInt(limit)  || 10,  100);
  const validOffset = Math.max(parseInt(offset) || 0,   0);

  return Pedido.findAndCountAll({
    where,
    include,
    order: [['createdAt', 'DESC']],
    limit:  validLimit,
    offset: validOffset,
  });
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
