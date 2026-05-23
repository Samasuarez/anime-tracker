const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  malId:        { type: Number, required: true },
  title:        { type: String, required: true },
  image:        String,
  score:        Number,
  synopsis:     String,
  genres:       [String],
  episodes:     Number,
  status:       String,
  addedAt:      { type: Date, default: Date.now },
});

// Evita duplicados por usuario
favoriteSchema.index({ userId: 1, malId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
