const menuService = require('../services/menu.service');

const listarMenus = async (req, res) => {
  const { limit, offset, ...filters } = req.query;
  const result = await menuService.listarMenus({ limit, offset, ...filters });
  // Si el repositorio devuelve paginación (rows/count), formatear respuesta
  if (result && result.rows) {
    res.json({
      data: result.rows,
      total: result.count,
      limit: parseInt(limit) || 10,
      offset: parseInt(offset) || 0,
      hasMore: (parseInt(offset) || 0) + result.rows.length < result.count
    });
  } else {
    res.json(result);
  }
};

const obtenerMenu = async (req, res) => {
  const menu = await menuService.obtenerMenu(req.params.id);
  res.json(menu);
};

const crearMenu = async (req, res) => {
  const menu = await menuService.crearMenu(req.body);
  res.status(201).json(menu);
};

const actualizarMenu = async (req, res) => {
  const menu = await menuService.actualizarMenu(req.params.id, req.body);
  res.json(menu);
};

const desactivarMenu = async (req, res) => {
  await menuService.desactivarMenu(req.params.id);
  res.json({ message: 'Menú desactivado exitosamente' });
};

const eliminarMenu = async (req, res) => {
  await menuService.eliminarMenu(req.params.id);
  res.status(204).end();
};

module.exports = {
  listarMenus,
  obtenerMenu,
  crearMenu,
  actualizarMenu,
  desactivarMenu,
  eliminarMenu,
};
