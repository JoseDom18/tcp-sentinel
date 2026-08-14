import type { ArchiveTestExecutionUseCase } from '../port/in/ArchiveTestExecutionUseCase';
import type { ArchiveTestExecutionPort } from '../port/out/ArchiveTestExecutionPort';

export class ArchiveTestExecutionService implements ArchiveTestExecutionUseCase {
  private readonly archiveTestExecutionPort: ArchiveTestExecutionPort;

  constructor(archiveTestExecutionPort: ArchiveTestExecutionPort) {
    this.archiveTestExecutionPort = archiveTestExecutionPort;
  }

  async execute(id: string): Promise<void> {
    return this.archiveTestExecutionPort.archiveTestExecution(id);
  }
}
