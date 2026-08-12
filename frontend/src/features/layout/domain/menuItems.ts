import type { MenuItem } from './MenuItem';
import { FiHome, FiUsers, FiSettings, FiActivity, FiUserPlus, FiServer, FiCheckSquare } from 'react-icons/fi';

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
    id: 'auxiliaries',
    title: 'Auxiliares',
    path: '/auxiliaries',
    icon: FiUserPlus,
    rolesAllowed: ['OPERADOR', 'ADMINISTRADOR'],
  },
  {
    id: 'plcs',
    title: 'Gestión PLC',
    path: '/admin/plcs',
    icon: FiServer,
    rolesAllowed: ['ADMINISTRADOR'],
  },
  {
    id: 'test-config',
    title: 'Config. de Test',
    path: '/admin/test-config',
    icon: FiCheckSquare,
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
