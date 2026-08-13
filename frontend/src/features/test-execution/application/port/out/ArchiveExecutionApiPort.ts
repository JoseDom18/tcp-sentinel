export interface ArchiveExecutionApiPort {
  archiveExecution(executionId: string): Promise<void>;
}
