import type { CreateUserPayload } from '../../../domain/User';
export interface CreateUserApiPort {
  createUser(payload: CreateUserPayload): Promise<void>;
}
