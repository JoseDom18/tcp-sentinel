export type Role = 'OPERADOR' | 'ADMINISTRADOR';

export interface AuthUser {
  id: string;
  username: string;
  fullName: string;
  role: Role | string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponseDto {
  id: string;
  username: string;
  fullName: string;
  role: string;
}
