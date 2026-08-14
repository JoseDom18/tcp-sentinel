import type { TestExecutionRecord, RegisterMappingInfo } from '../../../domain/TestExecutionRecord';

export interface GenerateTestExecutionPdfPort {
  generateAndDownloadPdf(record: TestExecutionRecord, plcRegisterMap?: Record<string, RegisterMappingInfo>): Promise<void>;
}
