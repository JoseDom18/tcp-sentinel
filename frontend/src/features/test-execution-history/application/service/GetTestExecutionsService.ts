import type { TestExecutionRecord } from '../../domain/TestExecutionRecord';
import type { GetTestExecutionsQuery } from '../port/in/GetTestExecutionsQuery';
import type { LoadTestExecutionPort } from '../port/out/LoadTestExecutionPort';

export class GetTestExecutionsService implements GetTestExecutionsQuery {
  private readonly loadTestExecutionPort: LoadTestExecutionPort;

  constructor(loadTestExecutionPort: LoadTestExecutionPort) {
    this.loadTestExecutionPort = loadTestExecutionPort;
  }

  async execute(includeArchived = false): Promise<TestExecutionRecord[]> {
    return this.loadTestExecutionPort.getTestExecutions(includeArchived);
  }
}
