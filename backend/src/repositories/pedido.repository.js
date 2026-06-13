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
  const { limit, offset, page, sortBy, order, ...rest } = filters;
  const where = {};
  if (rest.usuarioId) where.usuarioId = rest.usuarioId;
  if (rest.estado)    where.estado    = rest.estado;
  if (rest.menuId)    where.menuId    = rest.menuId;
  if (rest.fecha)     where.fecha     = rest.fecha;

  const menuWhere = {};
  if (rest.tipo) menuWhere.tipo = rest.tipo;

  const validLimit  = Math.min(parseInt(limit)  || 10,  100);
  let validOffset = Math.max(parseInt(offset) || 0,   0);
  
  if (page) {
    validOffset = (Math.max(parseInt(page), 1) - 1) * validLimit;
  }

  const sortColumn = sortBy || 'createdAt';
  const sortOrder = (order || 'DESC').toUpperCase();

  return Pedido.findAndCountAll({
    where,
    include: [
      { model: Menu, where: Object.keys(menuWhere).length > 0 ? menuWhere : undefined },
      { model: Usuario, attributes: ['id', 'nombre', 'email', 'rol'] }
    ],
    order: [[sortColumn, sortOrder]],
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
