function calcularCuposDiarios({ cuposDisponibles = 0, pedidosConfirmados = 0, pedidosPendientes = 0 } = {}) {
  const ocupados = pedidosConfirmados + pedidosPendientes;
  return Math.max(cuposDisponibles - ocupados, 0);
}

module.exports = {
  calcularCuposDiarios,
};