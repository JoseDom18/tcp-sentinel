import type { User } from '../../../domain/User';
export interface ListUsersUseCase {
  execute(): Promise<User[]>;
}
