import type { AuthUser } from '../../../domain/types';

export interface GetAuthSessionApiPort {
  getMe(): Promise<AuthUser>;
}
