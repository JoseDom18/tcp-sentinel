import type { TestExecutionRecord, RegisterMappingInfo } from '../../domain/TestExecutionRecord';
import type { ExportTestExecutionPdfUseCase } from '../port/in/ExportTestExecutionPdfUseCase';
import type { GenerateTestExecutionPdfPort } from '../port/out/GenerateTestExecutionPdfPort';

export class ExportTestExecutionPdfService implements ExportTestExecutionPdfUseCase {
  private readonly generateTestExecutionPdfPort: GenerateTestExecutionPdfPort;

  constructor(generateTestExecutionPdfPort: GenerateTestExecutionPdfPort) {
    this.generateTestExecutionPdfPort = generateTestExecutionPdfPort;
  }

  async execute(record: TestExecutionRecord, plcRegisterMap?: Record<string, RegisterMappingInfo>): Promise<void> {
    return this.generateTestExecutionPdfPort.generateAndDownloadPdf(record, plcRegisterMap);
  }
}
