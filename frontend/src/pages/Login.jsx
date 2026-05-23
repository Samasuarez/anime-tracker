import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [form,  setForm]  = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(form.username, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => { setIsRegister((v) => !v); setError(''); };

  return (
    <div className="min-h-screen bg-[#080810] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/4 left-1/3  w-96 h-96 bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-pink-600/8   rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-4 animate-float inline-block">⚡</div>
          <h1
            className="text-5xl font-black gradient-text tracking-wider"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            ANIME<br /><span className="text-white">TRACKER</span>
          </h1>
          <p className="text-gray-600 mt-3 text-sm">Tu universo anime, organizado.</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-purple-500/15 neon-glow">
          <h2 className="text-lg font-bold text-center mb-6 text-gray-200">
            {isRegister ? '✨ Crear cuenta' : '🎌 Bienvenido de vuelta'}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isRegister && (
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] text-gray-500 uppercase tracking-widest">Usuario</span>
                <input
                  type="text"
                  value={form.username}
                  onChange={set('username')}
                  placeholder="otaku_master"
                  required
                  className="bg-gray-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-gray-500 uppercase tracking-widest">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="otaku@anime.com"
                required
                className="bg-gray-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-gray-500 uppercase tracking-widest">Contraseña</span>
              <input
                type="password"
                value={form.password}
                onChange={set('password')}
                placeholder="••••••••"
                required
                minLength={6}
                className="bg-gray-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
              />
            </label>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="gradient-bg py-3 rounded-lg font-bold text-sm mt-1 transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin block" />
              )}
              {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
            </button>
          </form>

          <p className="text-center text-gray-600 text-xs mt-6">
            {isRegister ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
            <button onClick={toggle} className="text-purple-400 hover:text-purple-300 font-semibold transition-colors">
              {isRegister ? 'Iniciar sesión' : 'Registrarse'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
