import type { TestExecutionRecord, RegisterMappingInfo } from '../../../domain/TestExecutionRecord';

export interface ExportTestExecutionPdfUseCase {
  execute(record: TestExecutionRecord, plcRegisterMap?: Record<string, RegisterMappingInfo>): Promise<void>;
}
