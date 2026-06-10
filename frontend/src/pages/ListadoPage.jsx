import { useMemo, useState } from 'react';
import Filtros from '../components/pedidos/Filtros';
import PedidoTable from '../components/pedidos/PedidoTable';

const pedidos = [
  { id: 1, cliente: 'Ana Torres', menu: 'Vegetariano', estado: 'Confirmado' },
  { id: 2, cliente: 'Luis Pérez', menu: 'Ejecutivo', estado: 'Pendiente' },
  { id: 3, cliente: 'Marta Díaz', menu: 'Sin TACC', estado: 'Confirmado' },
];

export default function ListadoPage() {
  const [search, setSearch] = useState('');

  const filteredPedidos = useMemo(() => {
    const term = search.toLowerCase();

    return pedidos.filter((pedido) => {
      return [pedido.cliente, pedido.menu, pedido.estado].some((value) => value.toLowerCase().includes(term));
    });
  }, [search]);

  return (
    <>
      <section className="hero-card">
        <div>
          <p className="eyebrow">Pedidos</p>
          <h2>Listado y gestión</h2>
          <p>Vista base para buscar pedidos, revisar estados y entrar al detalle de cada registro.</p>
        </div>
        <div className="hero-stat">
          <span>Registros</span>
          <strong>{filteredPedidos.length}</strong>
        </div>
      </section>

      <div className="section-grid">
        <Filtros value={search} onChange={setSearch} />
        <PedidoTable pedidos={filteredPedidos} />
      </div>
    </>
  );
}