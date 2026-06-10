const menuRepository = require('../repositories/menu.repository');
const AppError = require('../utils/AppError');

const listarMenus = (filters) => menuRepository.findAll(filters);

const obtenerMenu = async (id) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menu no encontrado', 404);
  return menu;
};

const crearMenu = async (data) => {
  if (!data.nombre || !data.descripcion || !data.precio || !data.cupoDiario || !data.fecha) {
    throw new AppError('Faltan datos obligatorios del menu', 400);
  }

  return menuRepository.create(data);
};

module.exports = {
  listarMenus,
  obtenerMenu,
  crearMenu
};
