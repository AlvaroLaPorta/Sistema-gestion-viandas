import api from './api.service';

export const getMenus       = (params = {}) => api.get('/catalogo-de-viandas/listar-menus', { params });
export const createMenu     = (data)        => api.post('/catalogo-de-viandas/crear-menu-vianda', data);
export const updateMenu     = (id, data)    => api.put(`/catalogo-de-viandas/actualizar-menu-completo/${id}`, data);
export const toggleMenu     = (id, activo)  => api.patch(`/catalogo-de-viandas/actualizar-menu-parcial/${id}`, { activo });
export const deleteMenu     = (id)          => api.delete(`/catalogo-de-viandas/desactivar-menu-vianda/${id}`);
