const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  creatorName: {
    type: String,
    required: [true, 'El nombre del creador es obligatorio'],
    trim: true,
  },
  place: {
    type: String,
    required: [true, 'El lugar es obligatorio'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['open', 'closed'],
    default: 'open',
  },
  code: {
    type: String,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Antes de guardar, generar un codigo aleatorio de 6 caracteres
roundSchema.pre('save', function (next) {
  if (!this.code) {
    this.code = Math.random().toString(36).substring(2, 8).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Round', roundSchema);
