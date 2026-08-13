export interface ReadPlcVariableUseCase {
  execute(plcId: string, variableAddress: string): Promise<{ value: string; timestamp: string }>;
}
