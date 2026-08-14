import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMoreVertical, FiLogOut, FiPlayCircle } from 'react-icons/fi';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';

interface PageHeaderProps {
  title: string;
  description?: string;
  variant?: 'default' | 'red-fade' | 'indigo-fade';
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, variant = 'red-fade' }) => {
  const navigate = useNavigate();
  const { username, fullName, role, logout } = useAuthStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const displayName = fullName || username || 'Usuario';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const containerStyle =
    variant === 'red-fade'
      ? 'bg-gradient-to-r from-slate-800 via-slate-800 to-red-950/80 border border-red-900/40 shadow-xl shadow-red-950/20'
      : variant === 'indigo-fade'
      ? 'bg-gradient-to-r from-slate-800 via-slate-800 to-indigo-950/80 border border-indigo-900/40 shadow-xl shadow-indigo-950/20'
      : 'bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700';

  return (
    <div className={`flex items-center justify-between rounded-2xl p-6 transition-all duration-300 ${containerStyle}`}>

      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          title="Volver"
        >
          <FiArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">{title}</h1>
          {description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>}
        </div>
      </div>

      <div className="flex items-center space-x-6">


        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-full flex items-center justify-center font-bold text-white shadow-md border border-indigo-400/20">
            {getInitials(displayName)}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {displayName}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {role?.toLowerCase() || 'Operador'}
            </span>
          </div>

          
          <div className="relative ml-2" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <FiMoreVertical size={20} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                <div className="py-1">
                  <button 
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center transition-colors"
                    onClick={() => { setIsDropdownOpen(false); navigate('/test-execution'); }}
                  >
                    <FiPlayCircle className="mr-2 text-indigo-500" size={16} />
                    Iniciar Test
                  </button>
                  <div className="h-px bg-gray-100 dark:bg-gray-700 my-1"></div>
                  <button 
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center transition-colors font-medium"
                    onClick={handleLogout}
                  >
                    <FiLogOut className="mr-2" size={16} />
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
