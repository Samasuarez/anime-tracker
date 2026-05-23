const express   = require('express');
const router    = express.Router();
const Favorite  = require('../models/Favorite');
const auth      = require('../middleware/auth');

// GET /api/favorites — obtener favoritos del usuario
router.get('/', auth, async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.id }).sort({ addedAt: -1 });
    res.json(favorites);
  } catch {
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// POST /api/favorites — agregar favorito
router.post('/', auth, async (req, res) => {
  try {
    const { malId, title, image, score, synopsis, genres, episodes, status } = req.body;

    const exists = await Favorite.findOne({ userId: req.user.id, malId });
    if (exists) return res.status(400).json({ message: 'Ya está en favoritos' });

    const favorite = await Favorite.create({
      userId: req.user.id,
      malId, title, image, score, synopsis, genres, episodes, status,
    });

    res.status(201).json(favorite);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor', error: err.message });
  }
});

// DELETE /api/favorites/:malId — quitar favorito
router.delete('/:malId', auth, async (req, res) => {
  try {
    await Favorite.findOneAndDelete({ userId: req.user.id, malId: Number(req.params.malId) });
    res.json({ message: 'Eliminado de favoritos' });
  } catch {
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
