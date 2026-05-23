import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFavorites, removeFavorite } from '../api/animeAPI';
import AnimeCard from '../components/AnimeCard';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [toast,     setToast]     = useState('');

  useEffect(() => {
    getFavorites()
      .then(({ data }) => setFavorites(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = async (anime) => {
    try {
      await removeFavorite(anime.malId);
      setFavorites((prev) => prev.filter((f) => f.malId !== anime.malId));
      setToast('Eliminado 💔');
      setTimeout(() => setToast(''), 2500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-pink-500/90 text-white rounded-xl text-sm font-semibold">
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-4xl font-black gradient-text"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            MIS FAVORITOS
          </h1>
          <p className="text-gray-600 text-sm mt-2">
            {favorites.length === 0
              ? 'Tu colección está vacía'
              : `${favorites.length} anime${favorites.length !== 1 ? 's' : ''} guardados`}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-12 h-12 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
          </div>
        ) : favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="text-8xl animate-float">💜</div>
            <h3 className="text-xl font-bold text-gray-500">No hay favoritos aún</h3>
            <p className="text-gray-700 text-sm">
              Explora el catálogo y agrega animes a tu colección
            </p>
            <Link
              to="/"
              className="mt-2 px-6 py-2.5 gradient-bg rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Explorar animes →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favorites.map((anime) => (
              <AnimeCard
                key={anime.malId}
                anime={anime}
                isFavorite={true}
                onToggleFavorite={handleRemove}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
