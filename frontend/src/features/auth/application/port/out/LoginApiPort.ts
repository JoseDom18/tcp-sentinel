import type { AuthUser, LoginCredentials } from '../../../domain/types';

export interface LoginApiPort {
  login(credentials: LoginCredentials): Promise<AuthUser>;
}
