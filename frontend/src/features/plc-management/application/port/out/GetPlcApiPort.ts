import type { Plc } from '../../../domain/types';

export interface GetPlcApiPort {
  getPlc(id: string): Promise<Plc>;
}
