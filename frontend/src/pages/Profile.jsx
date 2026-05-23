import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getFavorites } from '../api/animeAPI';

export default function Profile() {
  const { user, logout }         = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    getFavorites()
      .then(({ data }) => setFavorites(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const avgScore = (() => {
    const scored = favorites.filter((f) => f.score);
    if (!scored.length) return '—';
    return (scored.reduce((s, f) => s + f.score, 0) / scored.length).toFixed(1);
  })();

  const uniqueGenres = [...new Set(favorites.flatMap((f) => f.genres ?? []))].length;

  const stats = [
    { label: 'Favoritos',  value: loading ? '…' : favorites.length, icon: '💜' },
    { label: 'Géneros',    value: loading ? '…' : uniqueGenres,      icon: '🎭' },
    { label: 'Score prom', value: loading ? '…' : avgScore,          icon: '⭐' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-5">

        {/* Card de perfil */}
        <div className="glass rounded-2xl p-8 border border-purple-500/15 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-purple-500/6 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">

            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center text-3xl font-black neon-glow select-none">
                {user?.username?.[0]?.toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-[#080810]" />
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1
                className="text-3xl font-black gradient-text"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                {user?.username}
              </h1>
              <p className="text-gray-600 text-sm mt-1">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3 flex-wrap">
                <span className="px-3 py-1 text-xs bg-purple-500/15 text-purple-300 rounded-full border border-purple-500/25">
                  🎌 Otaku
                </span>
                <span className="px-3 py-1 text-xs bg-emerald-500/15 text-emerald-300 rounded-full border border-emerald-500/25">
                  ● Activo
                </span>
              </div>
            </div>

            <button
              onClick={logout}
              className="shrink-0 px-4 py-2 text-xs text-red-400 border border-red-500/25 rounded-lg hover:bg-red-500/10 transition-all duration-200"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map(({ label, value, icon }) => (
            <div
              key={label}
              className="card-hover glass rounded-xl p-5 border border-white/8 text-center"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <div className="text-2xl font-black gradient-text">{value}</div>
              <div className="text-xs text-gray-600 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Favoritos recientes */}
        <div className="glass rounded-2xl p-6 border border-white/8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-white flex items-center gap-2">
              <span>💜</span> Favoritos recientes
            </h2>
            <Link
              to="/favorites"
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              Ver todos →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-3">🎌</p>
              <p className="text-gray-600 text-sm">Aún no tienes favoritos</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {favorites.slice(0, 8).map((anime) => (
                <div
                  key={anime.malId}
                  className="relative group aspect-[2/3] rounded-lg overflow-hidden bg-gray-900 card-hover"
                >
                  {anime.image ? (
                    <img
                      src={anime.image}
                      alt={anime.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl bg-gradient-to-br from-purple-900/40 to-pink-900/40">
                      🎌
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-1.5">
                    <p className="text-white text-[9px] font-medium leading-tight line-clamp-2">
                      {anime.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
