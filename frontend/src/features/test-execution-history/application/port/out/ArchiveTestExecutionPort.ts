export interface ArchiveTestExecutionPort {
  archiveTestExecution(id: string): Promise<void>;
}
