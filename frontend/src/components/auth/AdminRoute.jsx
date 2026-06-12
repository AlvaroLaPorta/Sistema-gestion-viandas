import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const AdminRoute = () => {
  const { isAuthenticated, rol } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (rol !== 'admin') return <Navigate to="/pedidos" replace />;
  return <Outlet />;
};

export default AdminRoute;
