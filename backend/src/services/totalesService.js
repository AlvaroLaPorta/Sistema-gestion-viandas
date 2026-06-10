function calcularTotalPedido(cantidad = 0, precioUnitario = 0) {
  return Number(cantidad) * Number(precioUnitario);
}

module.exports = {
  calcularTotalPedido,
};