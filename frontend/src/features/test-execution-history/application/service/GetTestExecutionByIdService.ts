import type { TestExecutionRecord } from '../../domain/TestExecutionRecord';
import type { GetTestExecutionByIdQuery } from '../port/in/GetTestExecutionByIdQuery';
import type { LoadTestExecutionPort } from '../port/out/LoadTestExecutionPort';

export class GetTestExecutionByIdService implements GetTestExecutionByIdQuery {
  private readonly loadTestExecutionPort: LoadTestExecutionPort;

  constructor(loadTestExecutionPort: LoadTestExecutionPort) {
    this.loadTestExecutionPort = loadTestExecutionPort;
  }

  async execute(id: string): Promise<TestExecutionRecord> {
    return this.loadTestExecutionPort.getTestExecutionById(id);
  }
}
