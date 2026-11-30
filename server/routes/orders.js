const express = require('express');
const router = express.Router();
const Round = require('../models/Round');
const Order = require('../models/Order');

// POST /api/rounds/:code/orders -- Agregar pedido a una ronda
router.post('/rounds/:code/orders', async (req, res) => {
  try {
    const round = await Round.findOne({ code: req.params.code.toUpperCase() });

    if (!round) {
      return res.status(404).json({ error: 'Ronda no encontrada' });
    }

    if (round.status === 'closed') {
      return res.status(400).json({ error: 'Esta ronda ya esta cerrada, no se pueden agregar pedidos' });
    }

    const { personName, drink, size, notes } = req.body;

    if (!personName || !drink) {
      return res.status(400).json({ error: 'personName y drink son obligatorios' });
    }

    const order = await Order.create({
      round: round._id,
      personName,
      drink,
      size: size || 'mediano',
      notes: notes || '',
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/orders/:id -- Eliminar un pedido
router.delete('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    // Verificar que la ronda aun este abierta
    const round = await Round.findById(order.round);
    if (round && round.status === 'closed') {
      return res.status(400).json({ error: 'No se puede eliminar un pedido de una ronda cerrada' });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pedido eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
