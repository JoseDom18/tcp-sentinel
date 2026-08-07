import type { User } from '../../domain/User';
import type { ListUsersUseCase } from '../port/in/ListUsersUseCase';
import type { ListUsersApiPort } from '../port/out/ListUsersApiPort';
import { listUsersApiAdapter } from '../../adapter/out/api/ListUsersApiAdapter';

export class ListUsersService implements ListUsersUseCase {
  private readonly apiPort: ListUsersApiPort;
  constructor(apiPort: ListUsersApiPort) {
    this.apiPort = apiPort;
  }
  async execute(): Promise<User[]> {
    return this.apiPort.listUsers();
  }
}
export const listUsersService = new ListUsersService(listUsersApiAdapter);
