export interface ActivateUserUseCase {
  execute(id: string): Promise<void>;
}
