import type { MenuItem } from './MenuItem';
import { FiHome, FiUsers, FiSettings, FiActivity } from 'react-icons/fi';

export const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    title: 'Inicio',
    path: '/',
    icon: FiHome,
    rolesAllowed: ['OPERADOR', 'ADMINISTRADOR'],
  },
  {
    id: 'monitoring',
    title: 'Monitoreo',
    path: '/monitoring',
    icon: FiActivity,
    rolesAllowed: ['OPERADOR', 'ADMINISTRADOR'],
  },
  {
    id: 'users',
    title: 'Usuarios',
    path: '/users',
    icon: FiUsers,
    rolesAllowed: ['ADMINISTRADOR'],
  },
  {
    id: 'settings',
    title: 'Configuración',
    path: '/settings',
    icon: FiSettings,
    rolesAllowed: ['ADMINISTRADOR'],
  },
];
