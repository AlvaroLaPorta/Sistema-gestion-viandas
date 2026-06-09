const { calcularCuposDiarios } = require('../../services/cuposService');

class ExampleService {
  async getGreeting(name) {
    return `Hola, ${name || 'mundo'}`;
  }

  calcularCupos(configuracion) {
    return calcularCuposDiarios(configuracion);
  }
}

module.exports = new ExampleService();
