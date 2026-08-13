export type ExecutionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABORTED';
export type OverallResult = 'PASSED' | 'FAILED';
export type ResultStatus = 'PASSED' | 'FAILED' | 'SKIPPED';

export interface AuxiliaryInfo {
  auxiliaryId: string;
  auxiliaryName: string;
}

export interface ExecutionCheckpointResult {
  id: string;
  sequenceOrder: number;
  checkpointId: string;
  checkpointPrompt: string;
  isPlcRequired: boolean;
  mappedPlcId?: string | null;
  plcName?: string | null;
  variableAddress?: string | null;
  resultStatus: ResultStatus;
  userComment?: string | null;
  measuredValue?: string | null;
  targetStandardType?: string | null;
  targetValue1?: string | null;
  targetValue2?: string | null;
  readTimestamp?: string | null;
  retryCount: number;
}

export interface TestExecution {
  id: string;
  testDefinitionId: string;
  testDefinitionVersion: number;
  status: ExecutionStatus;
  overallResult?: OverallResult | null;
  executionDate: string;
  operatorId: string;
  operatorName: string;
  totalCheckpoints: number;
  passedCount: number;
  failedCount: number;
  skippedCount: number;
  executionDurationSeconds?: number | null;
  configSnapshot: string;
  isArchived: boolean;
  archivedAt?: string | null;
  startedAt: string;
  completedAt?: string | null;
  auxiliaries: AuxiliaryInfo[];
  checkpointResults: ExecutionCheckpointResult[];
}

export interface StartExecutionDto {
  testDefinitionId: string;
  operatorId: string;
  operatorName: string;
  auxiliaryIds: string[];
}

export interface RecordResultDto {
  checkpointId: string;
  resultStatus: ResultStatus;
  userComment?: string;
  measuredValue?: string;
  retryCount: number;
}

export interface PlcConnectionStatus {
  plcId: string;
  connected: boolean;
  message: string;
}
