import type { MenuItem } from './MenuItem';
import { FiHome, FiUsers, FiUserPlus, FiServer, FiCheckSquare, FiPlay, FiClock } from 'react-icons/fi';



export const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    title: 'Inicio',
    path: '/',
    icon: FiHome,
    rolesAllowed: ['OPERADOR', 'ADMINISTRADOR'],
  },
  {
    id: 'test-execution',
    title: 'Módulo de Test',
    path: '/test-execution',
    icon: FiPlay,
    rolesAllowed: ['OPERADOR', 'ADMINISTRADOR'],
  },
  {
    id: 'history',
    title: 'Historial de Tests',
    path: '/history',
    icon: FiClock,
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
  }
];
