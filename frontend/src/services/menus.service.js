import api from './api.service';

export const getMenus       = (params = {}) => api.get('/menus', { params });
export const createMenu     = (data)        => api.post('/menus', data);
export const updateMenu     = (id, data)    => api.put(`/menus/${id}`, data);
export const toggleMenu     = (id, activo)  => api.patch(`/menus/${id}`, { activo });
export const deleteMenu     = (id)          => api.delete(`/menus/${id}`);
