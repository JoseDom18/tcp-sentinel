export type ExecutionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABORTED';
export type OverallResult = 'PASSED' | 'FAILED' | 'ABORTED';
export type CheckpointStatus = 'PASSED' | 'FAILED' | 'SKIPPED';

export interface CheckpointExecutionResultRecord {
  id: string;
  sequenceOrder?: number;
  stepOrder?: number;
  checkpointId: string;
  checkpointPrompt?: string;
  checkpointTitle?: string;
  isPlcRequired?: boolean;
  mappedPlcId?: string;
  plcName?: string;
  variableAddress?: string;
  variableName?: string;
  plcRegisterAddress?: string;
  resultStatus?: CheckpointStatus | string;
  status?: CheckpointStatus | string;
  userComment?: string;
  measuredValue?: string;
  actualReadValue?: string;
  targetStandardType?: string;
  targetValue1?: string;
  targetValue2?: string;
  expectedValue?: string;
  readTimestamp?: string;
  evaluatedAt?: string;
  retryCount?: number;
}

export interface TestExecutionAuxiliaryRecord {
  id?: string;
  auxiliaryId: string;
  auxiliaryName: string;
}

export interface TestExecutionRecord {
  id: string;
  testDefinitionId: string;
  testDefinitionVersion: number;
  testName?: string;
  status: ExecutionStatus;
  overallResult: OverallResult;
  executionDate: string;
  operatorId: string;
  operatorName: string;
  totalCheckpoints: number;
  passedCount: number;
  failedCount: number;
  skippedCount: number;
  executionDurationSeconds: number | null;
  configSnapshot?: string;
  isArchived: boolean;
  archivedAt: string | null;
  startedAt: string;
  completedAt: string | null;
  checkpointResults: CheckpointExecutionResultRecord[];
  auxiliaries?: TestExecutionAuxiliaryRecord[];
}

export const getTestName = (record: TestExecutionRecord): string => {
  if (record.testName && record.testName.trim()) {
    return record.testName;
  }
  if (record.configSnapshot) {
    try {
      const parsed = JSON.parse(record.configSnapshot);
      if (parsed && typeof parsed.name === 'string' && parsed.name.trim()) {
        return parsed.name;
      }
    } catch {
      // ignore JSON parse error
    }
  }
  return `Prueba ${record.testDefinitionId ? record.testDefinitionId.substring(0, 8) : record.id.substring(0, 8)}`;
};

export interface TestExecutionFilterOptions {
  searchQuery?: string;
  status?: string;
  includeArchived?: boolean;
  dateFrom?: string;
  dateTo?: string;
}

export interface RegisterMappingInfo {
  registerNumber: number;
  bitNumber?: number | null;
  name?: string;
}

export const getRegisterDisplayAddress = (
  rawAddress?: string,
  plcRegisterMap?: Record<string, RegisterMappingInfo>
): string => {
  if (!rawAddress) return 'N/A';

  if (plcRegisterMap && plcRegisterMap[rawAddress]) {
    const info = plcRegisterMap[rawAddress];
    const bitPart = (info.bitNumber !== null && info.bitNumber !== undefined) ? ` (Bit ${info.bitNumber})` : '';
    return `Reg. ${info.registerNumber}${bitPart}`;
  }

  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawAddress)) {
    return 'N/A';
  }

  return rawAddress;
};
