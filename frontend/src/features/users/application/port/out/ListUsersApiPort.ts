import type { User } from '../../../domain/User';
export interface ListUsersApiPort {
  listUsers(): Promise<User[]>;
}
