const { Pedido } = require('../models');

class PedidoRepository {
  findAll() {
    return Pedido.findAll();
  }

  findById(id) {
    return Pedido.findByPk(id);
  }

  create(data) {
    return Pedido.create(data);
  }

  update(id, data) {
    return Pedido.update(data, { where: { id } });
  }
}

module.exports = new PedidoRepository();