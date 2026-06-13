import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminRoute from './components/auth/AdminRoute';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DetallePage from './pages/DetallePage';
import ListadoPage from './pages/ListadoPage';
import MenusDashboard from './pages/MenusDashboard';
import ResumenPage from './pages/ResumenPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import ConfigPage from './pages/ConfigPage';

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/registro" element={<RegisterPage />} />
    
    {/* Rutas protegidas para todos los usuarios logueados */}
    <Route element={<ProtectedRoute />}>
      <Route path="/" element={<Navigate to="/pedidos" replace />} />
      <Route path="/pedidos" element={<ListadoPage />} />
      <Route path="/pedidos/:id" element={<DetallePage />} />
      <Route path="/configuracion" element={<ConfigPage />} />
    </Route>

    {/* Rutas exclusivas para administradores */}
    <Route element={<AdminRoute />}>
      <Route path="/admin/menus" element={<MenusDashboard />} />
      <Route path="/admin/resumen" element={<ResumenPage />} />
    </Route>

    {/* Fallback para rutas no encontradas */}
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
