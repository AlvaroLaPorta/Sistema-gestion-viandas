const { Usuario } = require('../models');

const create = (data, options = {}) => Usuario.create(data, options);

const findByEmail = (email) => Usuario.findOne({ where: { email } });

const findById = (id) => Usuario.findByPk(id, { attributes: { exclude: ['passwordHash'] } });

const findAll = () => Usuario.findAll({ attributes: { exclude: ['passwordHash'] } });

module.exports = {
  create,
  findByEmail,
  findById,
  findAll
};
