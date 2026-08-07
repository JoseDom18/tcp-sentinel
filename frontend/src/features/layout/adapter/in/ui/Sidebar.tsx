import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';
import { menuItems } from '../../../domain/menuItems';

export const Sidebar: React.FC = () => {
  const role = useAuthStore((state) => state.role);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const visibleItems = menuItems.filter((item) => item.rolesAllowed.includes((role as any) || '')); 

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
    </aside>
  );
};
