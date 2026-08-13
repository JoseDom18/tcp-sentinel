export interface ReadPlcVariableApiPort {
  readPlcVariable(plcId: string, variableAddress: string): Promise<{ value: string; timestamp: string }>;
}
