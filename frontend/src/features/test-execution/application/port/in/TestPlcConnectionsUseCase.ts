import type { PlcConnectionStatus } from '../../../domain/types';

export interface TestPlcConnectionsUseCase {
  execute(plcId: string): Promise<PlcConnectionStatus>;
}
