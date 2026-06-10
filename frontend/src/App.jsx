import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import DetallePage from './pages/DetallePage';
import ListadoPage from './pages/ListadoPage';
import LoginPage from './pages/LoginPage';

function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="content-panel">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/pedidos" replace />} />
            <Route path="/pedidos" element={<ListadoPage />} />
            <Route path="/pedidos/:pedidoId" element={<DetallePage />} />
            <Route path="*" element={<Navigate to="/pedidos" replace />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}