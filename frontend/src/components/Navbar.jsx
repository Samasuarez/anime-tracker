import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/',          label: 'Explorar',   icon: '🔍' },
  { to: '/favorites', label: 'Favoritos',  icon: '💜' },
  { to: '/profile',   label: 'Perfil',     icon: '👤' },
];

export default function Navbar() {
  const { user, logout }   = useAuth();
  const { pathname }       = useLocation();

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">⚡</span>
          <span
            className="font-black text-lg gradient-text tracking-wider"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            ANIME<span className="text-white">TRACKER</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {links.map(({ to, label, icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{icon}</span>
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>

        {/* User chip + logout */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/8">
            <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center text-xs font-black">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm text-gray-300 font-medium">{user?.username}</span>
          </div>
          <button
            onClick={logout}
            className="px-3 py-1.5 text-xs text-gray-500 rounded-lg border border-transparent hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
          >
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
