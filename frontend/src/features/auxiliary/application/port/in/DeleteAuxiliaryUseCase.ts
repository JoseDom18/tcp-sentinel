export interface DeleteAuxiliaryUseCase {
  execute(id: string): Promise<void>;
}
