const { Historial } = require('../models');

const create = (data, options = {}) => Historial.create(data, options);

const findByPedidoId = (pedidoId) => Historial.findAll({ where: { pedidoId }, order: [['createdAt', 'ASC']] });

module.exports = {
  create,
  findByPedidoId
};
