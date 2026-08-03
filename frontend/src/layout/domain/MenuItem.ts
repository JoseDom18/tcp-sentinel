import type { Role } from '../../auth/domain/User';
import type { IconType } from 'react-icons';

export interface MenuItem {
  id: string;
  title: string;
  path: string;
  icon: IconType;
  rolesAllowed: Role[];
}
