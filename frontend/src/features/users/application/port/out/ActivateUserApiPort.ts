export interface ActivateUserApiPort {
  activateUser(id: string): Promise<void>;
}
