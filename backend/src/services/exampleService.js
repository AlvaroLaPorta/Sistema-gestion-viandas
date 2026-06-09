// Servicio de ejemplo. Aquí irán la lógica de negocio y consultas a modelos.

class ExampleService {
  async getGreeting(name) {
    return `Hola, ${name || 'mundo'}`;
  }
}

module.exports = new ExampleService();
