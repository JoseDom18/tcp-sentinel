import type { DeleteUserUseCase } from '../port/in/DeleteUserUseCase';
import type { DeleteUserApiPort } from '../port/out/DeleteUserApiPort';
import { deleteUserApiAdapter } from '../../adapter/out/api/DeleteUserApiAdapter';

export class DeleteUserService implements DeleteUserUseCase {
  private readonly apiPort: DeleteUserApiPort;
  constructor(apiPort: DeleteUserApiPort) {
    this.apiPort = apiPort;
  }
  async execute(id: string): Promise<void> {
    return this.apiPort.deleteUser(id);
  }
}
export const deleteUserService = new DeleteUserService(deleteUserApiAdapter);
