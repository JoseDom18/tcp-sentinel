import type { AuthUser } from '../../../domain/types';

export interface GetAuthSessionUseCase {
  execute(): Promise<AuthUser>;
}
