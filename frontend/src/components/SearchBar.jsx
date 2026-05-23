import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) onSearch(q);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* Glow detrás del input */}
        <div className="absolute -inset-0.5 rounded-xl gradient-bg opacity-20 blur group-hover:opacity-40 transition-opacity duration-300" />

        <div className="relative flex gap-2 p-1.5 glass rounded-xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar anime... Naruto, One Piece, Attack on Titan"
            className="flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="gradient-bg px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin block" />
            ) : (
              <span>🔍</span>
            )}
            <span>Buscar</span>
          </button>
        </div>
      </div>
    </form>
  );
}
