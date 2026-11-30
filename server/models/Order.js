const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  round: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Round',
    required: true,
  },
  personName: {
    type: String,
    required: [true, 'Tu nombre es obligatorio'],
    trim: true,
  },
  drink: {
    type: String,
    required: [true, 'La bebida es obligatoria'],
    trim: true,
  },
  size: {
    type: String,
    enum: ['chico', 'mediano', 'grande'],
    default: 'mediano',
  },
  notes: {
    type: String,
    default: '',
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Order', orderSchema);
