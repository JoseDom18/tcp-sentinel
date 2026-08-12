export interface DeleteTestDefinitionUseCase {
  execute(id: string): Promise<void>;
}
