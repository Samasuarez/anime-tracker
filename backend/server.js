require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes      = require('./routes/auth');
const favoritesRoutes = require('./routes/favorites');
const animeRoutes     = require('./routes/animeRoutes');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/auth',      authRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/anime',     animeRoutes);
app.get('/', (_req, res) => res.json({ message: '⚡ Anime Tracker API corriendo' }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas conectado');
    app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Error MongoDB:', err.message);
    process.exit(1);
  });
