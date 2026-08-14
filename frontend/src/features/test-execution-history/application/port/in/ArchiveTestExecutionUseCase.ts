export interface ArchiveTestExecutionUseCase {
  execute(id: string): Promise<void>;
}
