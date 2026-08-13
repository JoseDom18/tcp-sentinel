export interface ArchiveExecutionUseCase {
  execute(executionId: string): Promise<void>;
}
