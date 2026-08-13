import { useState, useCallback } from 'react';
import type {
  TestExecution,
  StartExecutionDto,
  RecordResultDto,
  PlcConnectionStatus,
  ResultStatus,
} from '../../../domain/types';
import { evaluateStandard } from '../../../domain/evaluation';
import { getErrorMessage } from '../../../../../shared/api';

import { startExecutionSessionService } from '../../../application/service/StartExecutionSessionService';
import { recordCheckpointResultService } from '../../../application/service/RecordCheckpointResultService';
import { completeExecutionSessionService } from '../../../application/service/CompleteExecutionSessionService';
import { testPlcConnectionsService } from '../../../application/service/TestPlcConnectionsService';
import { readPlcVariableService } from '../../../application/service/ReadPlcVariableService';


export const useTestExecution = () => {
  const [currentExecution, setCurrentExecution] = useState<TestExecution | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [plcStatuses, setPlcStatuses] = useState<
    { plcId: string; plcName: string; connected: boolean; testing: boolean }[]
  >([]);
  const [isTestingPlcs, setIsTestingPlcs] = useState<boolean>(false);
  const [isPollingPlc, setIsPollingPlc] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const testPlcConnections = useCallback(async (plcList: { id: string; name: string }[]) => {
    setIsTestingPlcs(true);
    const initialStatuses = plcList.map((p) => ({
      plcId: p.id,
      plcName: p.name,
      connected: false,
      testing: true,
    }));
    setPlcStatuses(initialStatuses);

    const updated = await Promise.all(
      plcList.map(async (plc) => {
        try {
          const res: PlcConnectionStatus = await testPlcConnectionsService.execute(plc.id);
          return { plcId: plc.id, plcName: plc.name, connected: res.connected, testing: false };
        } catch {
          return { plcId: plc.id, plcName: plc.name, connected: false, testing: false };
        }
      })
    );
    setPlcStatuses(updated);
    setIsTestingPlcs(false);
  }, []);

  const startExecutionSession = useCallback(async (dto: StartExecutionDto) => {
    setIsLoading(true);
    setError(null);
    try {
      const exec = await startExecutionSessionService.execute(dto);
      setCurrentExecution(exec);
      setActiveStepIndex(0);
      return exec;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al iniciar la sesión de prueba.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const recordResult = useCallback(
    async (
      checkpointId: string,
      resultStatus: ResultStatus,
      userComment?: string,
      measuredValue?: string,
      retryCount = 0
    ) => {
      if (!currentExecution) return;
      setIsLoading(true);
      try {
        const dto: RecordResultDto = {
          checkpointId,
          resultStatus,
          userComment,
          measuredValue,
          retryCount,
        };
        const updated = await recordCheckpointResultService.execute(currentExecution.id, dto);
        setCurrentExecution(updated);
        if (activeStepIndex < updated.checkpointResults.length - 1) {
          setActiveStepIndex((idx) => idx + 1);
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al registrar resultado del checkpoint.'));
      } finally {
        setIsLoading(false);
      }
    },
    [currentExecution, activeStepIndex]
  );

  const readAndEvaluatePlcVariable = useCallback(
    async (plcId: string, variableAddress: string, standardType?: string, val1?: string, val2?: string) => {
      setIsPollingPlc(true);
      const startTime = Date.now();
      const maxDuration = 10000; // 10 seconds max polling

      while (Date.now() - startTime < maxDuration) {
        try {
          const res = await readPlcVariableService.execute(plcId, variableAddress);
          const isPassed = evaluateStandard(res.value, standardType, val1, val2);
          if (isPassed) {
            setIsPollingPlc(false);
            return res.value;
          }
        } catch {
          // Continue polling until timeout
        }
        await new Promise((r) => setTimeout(r, 1000));
      }
      setIsPollingPlc(false);
      return null; // Timed out without matching criteria
    },
    []
  );

  const completeExecutionSession = useCallback(async () => {
    if (!currentExecution) return null;
    setIsLoading(true);
    try {
      const completed = await completeExecutionSessionService.execute(currentExecution.id);
      setCurrentExecution(completed);
      return completed;
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al finalizar el test.'));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [currentExecution]);

  return {
    currentExecution,
    activeStepIndex,
    setActiveStepIndex,
    plcStatuses,
    isTestingPlcs,
    isPollingPlc,
    isLoading,
    error,
    testPlcConnections,
    startExecutionSession,
    recordResult,
    readAndEvaluatePlcVariable,
    completeExecutionSession,
  };
};
