import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import ListadoPage from './pages/ListadoPage';
import DetallePage from './pages/DetallePage';
import NotFoundPage from './pages/NotFoundPage';

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/" element={<Navigate to="/pedidos" replace />} />
      <Route path="/pedidos" element={<ListadoPage />} />
      <Route path="/pedidos/:id" element={<DetallePage />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
