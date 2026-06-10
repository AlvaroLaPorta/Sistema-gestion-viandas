const menuService = require('../services/menu.service');

const listarMenus = async (req, res) => {
  const menus = await menuService.listarMenus(req.query);
  res.json(menus);
};

const obtenerMenu = async (req, res) => {
  const menu = await menuService.obtenerMenu(req.params.id);
  res.json(menu);
};

const crearMenu = async (req, res) => {
  const menu = await menuService.crearMenu(req.body);
  res.status(201).json(menu);
};

module.exports = {
  listarMenus,
  obtenerMenu,
  crearMenu
};
