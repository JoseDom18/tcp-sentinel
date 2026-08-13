import type { Plc } from '../../../domain/types';

export interface UpdatePlcUseCase {
  updatePlc(id: string, plc: Plc): Promise<Plc>;
}
