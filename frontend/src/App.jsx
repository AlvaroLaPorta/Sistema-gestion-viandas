import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminRoute from './components/auth/AdminRoute';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ListadoPage from './pages/ListadoPage';
import DetallePage from './pages/DetallePage';
import MenusDashboard from './pages/MenusDashboard';
import NotFoundPage from './pages/NotFoundPage';

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/registro" element={<RegisterPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/" element={<Navigate to="/pedidos" replace />} />
      <Route path="/pedidos" element={<ListadoPage />} />
      <Route path="/pedidos/:id" element={<DetallePage />} />
    </Route>
    <Route element={<AdminRoute />}>
      <Route path="/admin/menus" element={<MenusDashboard />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
