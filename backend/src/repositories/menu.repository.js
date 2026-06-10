const { Op } = require('sequelize');
const { Menu } = require('../models');

const create = (data, options = {}) => Menu.create(data, options);

const findById = (id, options = {}) => Menu.findByPk(id, options);

const findAll = (filters = {}) => {
  const where = {};
  if (filters.activo !== undefined) {
    where.activo = filters.activo === true || filters.activo === 'true';
  }
  if (filters.fecha) where.fecha = filters.fecha;
  if (filters.search) {
    where.nombre = { [Op.like]: `%${filters.search}%` };
  }

  return Menu.findAll({ where, order: [['fecha', 'ASC'], ['nombre', 'ASC']] });
};

const update = async (id, data) => {
  const menu = await Menu.findByPk(id);
  if (!menu) return null;
  return menu.update(data);
};

module.exports = {
  create,
  findById,
  findAll,
  update
};
