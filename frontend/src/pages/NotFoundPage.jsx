import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <main className="app-shell center">
    <h1>404</h1>
    <p>La pagina solicitada no existe.</p>
    <Link to="/pedidos">Ir a pedidos</Link>
  </main>
);

export default NotFoundPage;
