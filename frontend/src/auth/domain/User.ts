export type Role = 'OPERADOR' | 'ADMINISTRADOR';

export interface User {
  id: string;
  name: string;
  last_name: string;
  user_name: string;
  rol: Role;
  is_active: boolean;
}
