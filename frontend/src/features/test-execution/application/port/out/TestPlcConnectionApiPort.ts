import type { PlcConnectionStatus } from '../../../domain/types';

export interface TestPlcConnectionApiPort {
  testPlcConnection(plcId: string): Promise<PlcConnectionStatus>;
}
