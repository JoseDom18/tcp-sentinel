import type { StandardType } from './EvaluationStandard';

export type TestDefinitionStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED';

export interface TestCheckpoint {
  id?: string;
  testDefinitionId?: string;
  prompt: string;
  sequenceOrder: number;
  isPlcRequired: boolean;
  mappedPlcId?: string | null;
  mappedPlcVariableId?: string | null;
  standardType?: StandardType | null;
  targetValue1?: string | null;
  targetValue2?: string | null;
}

export interface TestDefinition {
  id: string;
  name: string;
  description: string;
  version: number;
  status: TestDefinitionStatus;
  createdAt: string;
  updatedAt: string;
  assignedPlcIds: string[];
  checkpoints?: TestCheckpoint[];
  checkpointCount?: number;
  hasExecutionHistory?: boolean;
}

export interface CreateTestDefinitionDto {
  name: string;
  description: string;
  assignedPlcIds: string[];
  checkpoints: {
    prompt: string;
    sequenceOrder: number;
    isPlcRequired: boolean;
    mappedPlcId?: string | null;
    mappedPlcVariableId?: string | null;
    standardType?: StandardType | null;
    targetValue1?: string | null;
    targetValue2?: string | null;
  }[];
}

export interface UpdateTestDefinitionDto {
  name: string;
  description: string;
  assignedPlcIds: string[];
  checkpoints: {
    id?: string;
    prompt: string;
    sequenceOrder: number;
    isPlcRequired: boolean;
    mappedPlcId?: string | null;
    mappedPlcVariableId?: string | null;
    standardType?: StandardType | null;
    targetValue1?: string | null;
    targetValue2?: string | null;
  }[];
}


export interface ReorderCheckpointsDto {
  checkpointIdsInOrder: string[];
}
