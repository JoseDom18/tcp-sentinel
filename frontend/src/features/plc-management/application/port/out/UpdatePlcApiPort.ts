import type { Plc } from '../../../domain/types';

export interface UpdatePlcApiPort {
  updatePlc(id: string, plc: Plc): Promise<Plc>;
}
