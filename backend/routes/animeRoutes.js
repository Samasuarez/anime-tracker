const express = require('express');
const axios   = require('axios');
const router  = express.Router();

const JIKAN = 'https://api.jikan.moe/v4';

// Llama a Jikan desde el servidor — sin restricciones CORS
const jikanGet = async (url, params = {}) => {
  try {
    const { data } = await axios.get(url, { params, timeout: 10000 });
    return data;
  } catch (err) {
    // Jikan tiene rate-limit de 3 req/s — reintentar una vez si llega 429
    if (err.response?.status === 429) {
      await new Promise((r) => setTimeout(r, 1200));
      const { data } = await axios.get(url, { params, timeout: 10000 });
      return data;
    }
    throw err;
  }
};

// GET /api/anime/top?page=1
router.get('/top', async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const data = await jikanGet(`${JIKAN}/top/anime`, { page, limit: 20 });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

// GET /api/anime/search?q=naruto&page=1
router.get('/search', async (req, res) => {
  try {
    const { q, page = 1 } = req.query;
    if (!q) return res.status(400).json({ error: 'Parámetro "q" requerido' });
    const data = await jikanGet(`${JIKAN}/anime`, { q, page, limit: 20, sfw: true });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

// GET /api/anime/:id  — detalles completos de un anime
router.get('/:id', async (req, res) => {
  try {
    const data = await jikanGet(`${JIKAN}/anime/${req.params.id}/full`);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

module.exports = router;
