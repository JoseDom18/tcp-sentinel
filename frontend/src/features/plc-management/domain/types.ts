export type DataType = 'BOOLEAN' | 'INT16' | 'INT32' | 'FLOAT32';

export interface RegisterMapping {
  id?: string;
  name: string;
  registerNumber: number;
  dataType: DataType;
  bitNumber?: number;
  description?: string;
}

export interface Plc {
  id?: string;
  name: string;
  ipAddress: string;
  port: number;
  totalExpectedRegisters: number;
  creationDate?: string;
  modifiedAt?: string;
  mappings: RegisterMapping[];
}
