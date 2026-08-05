import React, { useState } from 'react';
import { FiUser, FiLock } from 'react-icons/fi';
import { useAuthStore } from '../../../application/service/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(username, password);
      navigate('/');
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Error al iniciar sesión. Verifica tus credenciales.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-slate-800 to-slate-900">
      <div className="w-full max-w-[400px] p-10 rounded-2xl bg-slate-800/70 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        <h1 className="text-3xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent text-center mb-8">
          TCP Sentinel
        </h1>

        {error && <div className="text-sm text-red-500 mt-[-0.75rem] mb-4 p-2 bg-red-500/10 border-l-[3px] border-red-500 rounded">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 mb-5">
            <label htmlFor="username" className="text-sm font-medium text-slate-400">Usuario</label>
            <div className="relative flex items-center">
              <FiUser className="absolute left-4 text-slate-400" />
              <input
                id="username"
                type="text"
                className="w-full bg-slate-900/50 border border-slate-700 text-slate-50 py-3 pr-4 pl-11 rounded-lg text-base transition-all focus:outline-none focus:border-blue-500 focus:ring-[2px] focus:ring-blue-500/20"
                placeholder="Ingresa tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mb-5">
            <label htmlFor="password" className="text-sm font-medium text-slate-400">Contraseña</label>
            <div className="relative flex items-center">
              <FiLock className="absolute left-4 text-slate-400" />
              <input
                id="password"
                type="password"
                className="w-full bg-slate-900/50 border border-slate-700 text-slate-50 py-3 pr-4 pl-11 rounded-lg text-base transition-all focus:outline-none focus:border-blue-500 focus:ring-[2px] focus:ring-blue-500/20"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-500 text-white border-none py-3 px-6 rounded-lg font-medium cursor-pointer transition-all hover:bg-blue-600 hover:-translate-y-[1px] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 mt-4" disabled={isLoading}>
            {isLoading ? 'Iniciando sesión...' : 'Ingresar'}
          </button>
          
          <div className="mt-6 text-center text-sm text-slate-400">
            ¿Eres un usuario nuevo?{' '}
            <Link to="/setup-account" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Activa tu cuenta
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
