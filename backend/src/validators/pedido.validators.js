const { body, validationResult } = require('express-validator');

exports.validateCreatePedido = [
  body('menuId')
    .isInt({ min: 1 })
    .withMessage('menuId debe ser un número entero válido'),
  body('cantidad')
    .isInt({ min: 1 })
    .withMessage('La cantidad debe ser un número entero mayor a 0'),
];

exports.validateChangePedidoEstado = [
  body('estado')
    .isIn(['pendiente', 'confirmado', 'cancelado'])
    .withMessage('Estado inválido. Debe ser: pendiente, confirmado o cancelado'),
];

exports.handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validación fallida',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }
  next();
};
