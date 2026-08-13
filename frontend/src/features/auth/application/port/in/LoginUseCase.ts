import type { AuthUser, LoginCredentials } from '../../../domain/types';

export interface LoginUseCase {
  execute(credentials: LoginCredentials): Promise<AuthUser>;
}
