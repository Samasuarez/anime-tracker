import { useState, useEffect, useCallback, useRef } from 'react';
import { searchAnime, getTopAnime, addFavorite, removeFavorite, getFavorites, mapAnime } from '../api/animeAPI';
import SearchBar from '../components/SearchBar';
import AnimeCard from '../components/AnimeCard';

function Toast({ message, type }) {
  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl text-sm font-semibold shadow-lg transition-all duration-300 ${
        type === 'error' ? 'bg-red-500/95 text-white' : 'gradient-bg text-white'
      }`}
    >
      {message}
    </div>
  );
}

export default function Home() {
  const [animes,        setAnimes]        = useState([]);
  const [favorites,     setFavorites]     = useState(new Map()); // malId → favorite obj
  const [loading,       setLoading]       = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [isSearchMode,  setIsSearchMode]  = useState(false);
  const [toast,         setToast]         = useState(null);
  const [page,          setPage]          = useState(1);
  const [hasMore,       setHasMore]       = useState(true);
  const toastTimer = useRef(null);

  const notify = (message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  };

  const loadFavorites = useCallback(async () => {
    try {
      const { data } = await getFavorites();
      setFavorites(new Map(data.map((f) => [f.malId, f])));
    } catch {
      // silencioso — el usuario puede no tener token aún
    }
  }, []);

  const loadTop = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const data   = await getTopAnime(p);
      const mapped = data.data.map(mapAnime);
      setAnimes((prev) => (p === 1 ? mapped : [...prev, ...mapped]));
      setHasMore(data.pagination?.has_next_page ?? false);
    } catch {
      notify('Error al cargar los animes', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTop(1);
    loadFavorites();
    return () => clearTimeout(toastTimer.current);
  }, [loadTop, loadFavorites]);

  const handleSearch = async (query) => {
    setSearchLoading(true);
    setIsSearchMode(true);
    try {
      const data   = await searchAnime(query);
      const mapped = data.data.map(mapAnime);
      setAnimes(mapped);
      setHasMore(false);
    } catch {
      notify('Error en la búsqueda', 'error');
    } finally {
      setSearchLoading(false);
    }
  };

  const clearSearch = () => {
    setIsSearchMode(false);
    setPage(1);
    loadTop(1);
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    loadTop(next);
  };

  const handleToggleFavorite = async (anime) => {
    if (favorites.has(anime.malId)) {
      try {
        await removeFavorite(anime.malId);
        setFavorites((prev) => {
          const next = new Map(prev);
          next.delete(anime.malId);
          return next;
        });
        notify('Eliminado de favoritos 💔');
      } catch {
        notify('No se pudo quitar el favorito', 'error');
      }
    } else {
      try {
        const { data } = await addFavorite(anime);
        setFavorites((prev) => new Map(prev).set(data.malId, data));
        notify('Agregado a favoritos 💜');
      } catch (err) {
        notify(err.response?.data?.message ?? 'Error al guardar', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {toast && <Toast {...toast} />}

      {/* Hero / Buscador */}
      <section className="relative py-14 text-center px-4">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/3  w-80 h-80 bg-purple-500/8 rounded-full blur-3xl" />
          <div className="absolute top-0 right-1/3 w-80 h-80 bg-pink-500/8   rounded-full blur-3xl" />
        </div>

        <p className="text-gray-600 text-xs uppercase tracking-[0.3em] mb-3">
          Descubre tu próximo favorito
        </p>
        <h1
          className="text-5xl md:text-6xl font-black mb-2 leading-none"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          <span className="gradient-text">ANIME</span>
          <br />
          <span className="text-white">TRACKER</span>
        </h1>
        <p className="text-gray-600 text-sm mb-8">
          {favorites.size > 0
            ? `${favorites.size} anime${favorites.size !== 1 ? 's' : ''} en tu colección`
            : 'Empieza a construir tu colección'}
        </p>

        <SearchBar onSearch={handleSearch} loading={searchLoading} />

        {isSearchMode && (
          <button
            onClick={clearSearch}
            className="mt-4 text-xs text-gray-600 hover:text-purple-400 transition-colors"
          >
            ← Volver al Top Anime
          </button>
        )}
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-white flex items-center gap-2">
            {isSearchMode ? '🔍 Resultados' : '🏆 Top Anime'}
          </h2>
          <span className="text-xs text-gray-600">{animes.length} títulos</span>
        </div>

        {loading && animes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
            <span className="text-gray-600 text-sm">Cargando animes...</span>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {animes.map((anime) => (
                <AnimeCard
                  key={anime.malId}
                  anime={anime}
                  isFavorite={favorites.has(anime.malId)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>

            {!isSearchMode && hasMore && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="px-8 py-3 glass border border-purple-500/25 rounded-xl text-sm font-semibold hover:border-purple-500/50 hover:bg-purple-500/8 transition-all duration-200 disabled:opacity-40"
                >
                  {loading ? 'Cargando…' : 'Cargar más animes'}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
