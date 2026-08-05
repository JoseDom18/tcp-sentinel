import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiLogOut, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';
import { menuItems } from '../../../domain/menuItems';

export const Sidebar: React.FC = () => {
  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const visibleItems = menuItems.filter((item) => item.rolesAllowed.includes((role as any) || '')); 

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name ? name.substring(0, 2).toUpperCase() : 'U';
  };

  return (
    <aside className={`flex flex-col bg-slate-800 border-r border-slate-700 transition-[width] duration-300 ease-in-out relative ${isCollapsed ? 'w-20' : 'w-[250px]'}`}>
      <div className={`p-6 border-b border-slate-700 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <h2 className={`text-xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent ${isCollapsed ? 'hidden' : 'block'}`}>
          TCP Sentinel
        </h2>
        <button className="p-2 rounded bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer border-none" onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-4">
        {visibleItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 py-3 text-slate-400 no-underline transition-all whitespace-nowrap overflow-hidden border-l-[3px] ${isCollapsed ? 'justify-center px-3' : 'px-6'} ${isActive ? 'text-slate-50 bg-white/5 border-blue-500' : 'border-transparent hover:text-slate-50 hover:bg-white/5 hover:border-blue-500'}`
            }
          >
            <item.icon size={20} className="shrink-0" />
            <span className={isCollapsed ? 'hidden' : 'block'}>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div className={`p-4 border-t border-slate-700 flex items-center ${isCollapsed ? 'flex-col justify-center gap-4' : 'justify-between'}`}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-9 h-9 shrink-0 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center font-semibold text-white">
            {getInitials(username || '')}
          </div>
          <div className={`flex flex-col ${isCollapsed ? 'hidden' : ''}`}>
            <span className="text-sm font-medium text-slate-50">
              {username || 'Usuario'}
            </span>
            <span className="text-xs text-slate-400 capitalize">
              {role?.toLowerCase() || 'Operador'}
            </span>
          </div>
        </div>
        <button onClick={handleLogout} className="p-2 rounded bg-transparent text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer border-none" title="Cerrar sesión">
          <FiLogOut size={20} />
        </button>
      </div>
    </aside>
  );
};
