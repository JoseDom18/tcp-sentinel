export interface DeleteUserApiPort {
  deleteUser(id: string): Promise<void>;
}
