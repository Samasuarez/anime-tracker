import { useState } from 'react';

const scoreColor = (score) => {
  if (!score) return 'text-gray-500';
  if (score >= 8) return 'text-emerald-400';
  if (score >= 6) return 'text-yellow-400';
  return 'text-red-400';
};

const truncate = (text, max = 110) => {
  if (!text) return 'Sin sinopsis disponible.';
  return text.length > max ? text.slice(0, max) + '…' : text;
};

export default function AnimeCard({ anime, isFavorite, onToggleFavorite }) {
  const [imgFail, setImgFail] = useState(false);

  return (
    <article className="card-hover glass rounded-xl overflow-hidden border border-white/8 flex flex-col h-full">

      {/* Imagen */}
      <div className="relative overflow-hidden bg-gray-900 aspect-[2/3]">
        {anime.image && !imgFail ? (
          <img
            src={anime.image}
            alt={anime.title}
            onError={() => setImgFail(true)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-purple-900/40 to-pink-900/40">
            🎌
          </div>
        )}

        {/* Score badge */}
        {anime.score && (
          <div className="absolute top-2 right-2 glass px-2 py-0.5 rounded-md border border-white/10 flex items-center gap-1">
            <span className="text-yellow-400 text-xs">★</span>
            <span className={`text-xs font-bold ${scoreColor(anime.score)}`}>{anime.score}</span>
          </div>
        )}

        {/* Favorito activo: badge */}
        {isFavorite && (
          <div className="absolute top-2 left-2 w-6 h-6 flex items-center justify-center rounded-full bg-pink-500/80 text-xs">
            💜
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-gray-950 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <h3
          className="text-white font-bold leading-snug line-clamp-2 text-xs"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          {anime.title}
        </h3>

        {/* Géneros */}
        {anime.genres?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {anime.genres.slice(0, 3).map((g) => (
              <span
                key={g}
                className="text-[10px] px-1.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20"
              >
                {g}
              </span>
            ))}
          </div>
        )}

        {/* Sinopsis */}
        <p className="text-gray-500 text-[11px] leading-relaxed flex-1">
          {truncate(anime.synopsis)}
        </p>

        {/* Episodios */}
        {anime.episodes && (
          <p className="text-[10px] text-gray-600">
            📺 {anime.episodes} eps · {anime.status ?? '—'}
          </p>
        )}

        {/* CTA */}
        <button
          onClick={() => onToggleFavorite(anime)}
          className={`mt-1 w-full py-2 rounded-lg text-xs font-bold transition-all duration-200 active:scale-95 ${
            isFavorite
              ? 'bg-pink-500/15 text-pink-400 border border-pink-500/30 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30'
              : 'gradient-bg text-white hover:opacity-90 hover:scale-[1.02]'
          }`}
        >
          {isFavorite ? '💔 Quitar favorito' : '💜 Agregar favorito'}
        </button>
      </div>
    </article>
  );
}
