import type { StartExecutionApiPort } from './StartExecutionApiPort';
import type { RecordResultApiPort } from './RecordResultApiPort';
import type { CompleteExecutionApiPort } from './CompleteExecutionApiPort';
import type { TestPlcConnectionApiPort } from './TestPlcConnectionApiPort';
import type { ReadPlcVariableApiPort } from './ReadPlcVariableApiPort';
import type { GetExecutionByIdApiPort } from './GetExecutionByIdApiPort';
import type { ListExecutionsApiPort } from './ListExecutionsApiPort';
import type { ArchiveExecutionApiPort } from './ArchiveExecutionApiPort';
import type { AbortExecutionApiPort } from './AbortExecutionApiPort';

export interface TestExecutionApiPort
  extends StartExecutionApiPort,
    RecordResultApiPort,
    CompleteExecutionApiPort,
    TestPlcConnectionApiPort,
    ReadPlcVariableApiPort,
    GetExecutionByIdApiPort,
    ListExecutionsApiPort,
    ArchiveExecutionApiPort,
    AbortExecutionApiPort {}
