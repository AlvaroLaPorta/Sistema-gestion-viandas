const menuRepository = require('../repositories/menu.repository');
const pedidoRepository = require('../repositories/pedido.repository');
const AppError = require('../utils/AppError');

const listarMenus = (filters) => menuRepository.findAll(filters);

const obtenerMenu = async (id) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menu no encontrado', 404);
  return menu;
};

const crearMenu = async (data) => {
  if (!data.nombre || !data.precio || !data.fecha) {
    throw new AppError('Faltan datos obligatorios del menu', 400);
  }
  return menuRepository.create(data);
};

const actualizarMenu = async (id, data) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menú no encontrado', 404);

  // No permitir cambiar fecha si hay pedidos asociados
  if (data.fecha && data.fecha !== menu.fecha) {
    const resultado = await pedidoRepository.findAll({ menuId: id });
    const cantidadPedidos = Array.isArray(resultado)
      ? resultado.length
      : (resultado.count ?? resultado.rows?.length ?? 0);
    if (cantidadPedidos > 0) {
      throw new AppError('No se puede cambiar la fecha de un menú que ya tiene pedidos asociados. Por favor, crea un nuevo menú para la otra fecha.', 409);
    }
  }

  // No permitir reducir cupo por debajo de lo ya reservado (pendiente + confirmado)
  if (data.cupoDiario !== undefined && data.cupoDiario < menu.cupoDiario) {
    const reservados = await pedidoRepository.sumCantidadReservada(id);
    if (data.cupoDiario < reservados) {
      throw new AppError(`No se puede reducir el cupo a ${data.cupoDiario} porque ya hay ${reservados} viandas reservadas (pendientes o confirmadas)`, 409);
    }
  }

  return menuRepository.update(id, data);
};

const desactivarMenu = async (id) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menú no encontrado', 404);
  return menuRepository.update(id, { activo: false });
};

const eliminarMenu = async (id) => {
  const menu = await menuRepository.findById(id);
  if (!menu) throw new AppError('Menú no encontrado', 404);
  await menu.destroy();
};

module.exports = {
  listarMenus,
  obtenerMenu,
  crearMenu,
  actualizarMenu,
  desactivarMenu,
  eliminarMenu,
};
