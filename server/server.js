const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Conexion a MongoDB ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch((err) => console.error('Error conectando a MongoDB:', err.message));

// --- Rutas ---
const roundsRouter = require('./routes/rounds');
const ordersRouter = require('./routes/orders');

app.use('/api/rounds', roundsRouter);
app.use('/api', ordersRouter);

// Ruta raiz para verificar que el server esta vivo
app.get('/', (req, res) => {
  res.json({ message: 'Cola de Cafe API funcionando' });
});

// --- Iniciar servidor ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
