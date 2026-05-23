import axios from 'axios';

// Mapea la respuesta cruda de Jikan al formato que usa la app
export const mapAnime = (a) => ({
  malId:    a.mal_id,
  title:    a.title,
  image:    a.images?.jpg?.large_image_url ?? a.images?.jpg?.image_url ?? null,
  score:    a.score ?? null,
  synopsis: a.synopsis ?? null,
  genres:   a.genres?.map((g) => g.name) ?? [],
  episodes: a.episodes ?? null,
  status:   a.status ?? null,
});

// Todas las llamadas van al backend (que hace de proxy hacia Jikan — sin CORS)
export const searchAnime = (query, page = 1) =>
  axios.get('/api/anime/search', { params: { q: query, page } }).then((r) => r.data);

export const getTopAnime = (page = 1) =>
  axios.get('/api/anime/top', { params: { page } }).then((r) => r.data);

export const getAnimeById = (id) =>
  axios.get(`/api/anime/${id}`).then((r) => r.data);

// --- Favoritos (backend propio) ---
export const getFavorites   = ()      => axios.get('/api/favorites');
export const addFavorite    = (anime) => axios.post('/api/favorites', anime);
export const removeFavorite = (malId) => axios.delete(`/api/favorites/${malId}`);
