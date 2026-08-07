import type { UpdateUserPayload } from '../../../domain/User';
export interface UpdateUserApiPort {
  updateUser(id: string, payload: UpdateUserPayload): Promise<void>;
}
