const express = require('express');
const router = express.Router();
const Round = require('../models/Round');
const Order = require('../models/Order');

// POST /api/rounds -- Crear una ronda nueva
router.post('/', async (req, res) => {
  try {
    const { creatorName, place } = req.body;

    if (!creatorName || !place) {
      return res.status(400).json({ error: 'creatorName y place son obligatorios' });
    }

    const round = await Round.create({ creatorName, place });
    res.status(201).json(round);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rounds -- Listar rondas abiertas
router.get('/', async (req, res) => {
  try {
    const rounds = await Round.find({ status: 'open' }).sort({ createdAt: -1 });

    // Para cada ronda, contar cuantos pedidos tiene
    const roundsWithCount = await Promise.all(
      rounds.map(async (round) => {
        const orderCount = await Order.countDocuments({ round: round._id });
        return { ...round.toObject(), orderCount };
      })
    );

    res.json(roundsWithCount);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rounds/:code -- Obtener una ronda por codigo con sus pedidos
router.get('/:code', async (req, res) => {
  try {
    const round = await Round.findOne({ code: req.params.code.toUpperCase() });

    if (!round) {
      return res.status(404).json({ error: 'Ronda no encontrada' });
    }

    const orders = await Order.find({ round: round._id }).sort({ createdAt: 1 });

    res.json({ ...round.toObject(), orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/rounds/:code/close -- Cerrar una ronda
router.patch('/:code/close', async (req, res) => {
  try {
    const round = await Round.findOneAndUpdate(
      { code: req.params.code.toUpperCase(), status: 'open' },
      { status: 'closed' },
      { new: true }
    );

    if (!round) {
      return res.status(404).json({ error: 'Ronda no encontrada o ya esta cerrada' });
    }

    const orders = await Order.find({ round: round._id }).sort({ createdAt: 1 });
    res.json({ ...round.toObject(), orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rounds/:code/summary -- Resumen agrupado para comprar
router.get('/:code/summary', async (req, res) => {
  try {
    const round = await Round.findOne({ code: req.params.code.toUpperCase() });

    if (!round) {
      return res.status(404).json({ error: 'Ronda no encontrada' });
    }

    const orders = await Order.find({ round: round._id }).sort({ createdAt: 1 });

    // Agrupar por bebida+tamano para ver cuantas de cada una
    const grouped = {};
    orders.forEach((order) => {
      const key = `${order.drink} ${order.size}`;
      if (!grouped[key]) {
        grouped[key] = { drink: order.drink, size: order.size, count: 0, people: [] };
      }
      grouped[key].count++;
      grouped[key].people.push({ name: order.personName, notes: order.notes });
    });

    res.json({
      place: round.place,
      creatorName: round.creatorName,
      status: round.status,
      totalDrinks: orders.length,
      orders: orders.map((o) => ({
        personName: o.personName,
        drink: o.drink,
        size: o.size,
        notes: o.notes,
      })),
      grouped: Object.values(grouped),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
