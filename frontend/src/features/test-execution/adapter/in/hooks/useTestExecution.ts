import { useState, useCallback } from 'react';
import type {
  TestExecution,
  StartExecutionDto,
  RecordResultDto,
  PlcConnectionStatus,
  ResultStatus,
} from '../../../domain/types';
import type { TestDefinition } from '../../../../test-config-management/domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import { evaluateStandard } from '../../../domain/evaluation';
import { getErrorMessage } from '../../../../../shared/api';

import { startExecutionSessionService } from '../../../application/service/StartExecutionSessionService';
import { recordCheckpointResultService } from '../../../application/service/RecordCheckpointResultService';
import { completeExecutionSessionService } from '../../../application/service/CompleteExecutionSessionService';
import { abortExecutionSessionService } from '../../../application/service/AbortExecutionSessionService';
import { testPlcConnectionsService } from '../../../application/service/TestPlcConnectionsService';
import { readPlcVariableService } from '../../../application/service/ReadPlcVariableService';
import { getTestDefinitionsService } from '../../../../test-config-management/application/service/GetTestDefinitionsService';
import { getTestDefinitionByIdService } from '../../../../test-config-management/application/service/GetTestDefinitionByIdService';
import { listAuxiliariesService } from '../../../../auxiliary/application/service/ListAuxiliariesService';
import { listPlcsService } from '../../../../plc-management/application/service/ListPlcsService';

export const useTestExecution = () => {
  const [currentExecution, setCurrentExecution] = useState<TestExecution | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [plcStatuses, setPlcStatuses] = useState<
    { plcId: string; plcName: string; ipAddress?: string; port?: number; connected: boolean; testing: boolean }[]
  >([]);
  const [isTestingPlcs, setIsTestingPlcs] = useState<boolean>(false);
  const [isPollingPlc, setIsPollingPlc] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Test selection and Auxiliaries states
  const [testDefinitions, setTestDefinitions] = useState<TestDefinition[]>([]);
  const [selectedTestId, setSelectedTestId] = useState<string>('');
  const [selectedTest, setSelectedTest] = useState<TestDefinition | null>(null);
  const [auxiliaryOptions, setAuxiliaryOptions] = useState<{ id: string; fullName: string }[]>([]);
  const [selectedAuxiliaryIds, setSelectedAuxiliaryIds] = useState<string[]>([]);

  /**
   * Carga las definiciones de test activas disponibles.
   */
  const loadTestDefinitions = useCallback(async () => {
    try {
      const defs = await getTestDefinitionsService.execute();
      const activeDefs = defs.filter((t) => t.status === 'ACTIVE');
      setTestDefinitions(activeDefs);
      return activeDefs;
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al cargar las definiciones de test.'));
      return [];
    }
  }, []);

  /**
   * Carga los auxiliares registrados en el sistema.
   */
  const loadAuxiliaryOptions = useCallback(async () => {
    try {
      const auxList = await listAuxiliariesService.execute();
      const options = auxList.map((a) => ({ id: a.id, fullName: a.fullName }));
      setAuxiliaryOptions(options);
      return options;
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al cargar la lista de auxiliares.'));
      return [];
    }
  }, []);

  /**
   * Prueba la conectividad vía Modbus TCP con la lista de PLCs dada.
   */
  const testPlcConnections = useCallback(
    async (plcList: { id: string; name: string; ipAddress?: string; port?: number }[]) => {
      setIsTestingPlcs(true);
      const initialStatuses = plcList.map((p) => ({
        plcId: p.id,
        plcName: p.name,
        ipAddress: p.ipAddress,
        port: p.port,
        connected: false,
        testing: true,
      }));
      setPlcStatuses(initialStatuses);

      const updated = await Promise.all(
        plcList.map(async (plc) => {
          try {
            const res: PlcConnectionStatus = await testPlcConnectionsService.execute(plc.id);
            return {
              plcId: plc.id,
              plcName: plc.name,
              ipAddress: plc.ipAddress,
              port: plc.port,
              connected: res.connected,
              testing: false,
            };
          } catch {
            return {
              plcId: plc.id,
              plcName: plc.name,
              ipAddress: plc.ipAddress,
              port: plc.port,
              connected: false,
              testing: false,
            };
          }
        })
      );
      setPlcStatuses(updated);
      setIsTestingPlcs(false);
    },
    []
  );

  /**
   * Selecciona una definición de test por ID, carga sus detalles completos, consulta los metadatos de los PLCs y prueba su conexión.
   */
  const selectTest = useCallback(
    async (id: string) => {
      setSelectedTestId(id);
      if (!id) {
        setSelectedTest(null);
        setPlcStatuses([]);
        return;
      }
      try {
        const fullTest = await getTestDefinitionByIdService.execute(id);
        setSelectedTest(fullTest);

        if (fullTest && fullTest.assignedPlcIds && fullTest.assignedPlcIds.length > 0) {
          // Consultar metadatos completos de los PLCs registrados a través del servicio listPlcsService (ListPlcsUseCase)
          let allPlcs: Plc[] = [];
          try {
            allPlcs = await listPlcsService.listPlcs();
          } catch {
            // Si falla la consulta de PLCs, se continúa con valores por defecto
          }

          const plcList = fullTest.assignedPlcIds.map((pId) => {
            const matched = allPlcs.find((p) => p.id === pId);
            return {
              id: pId,
              name: matched ? matched.name : `PLC-${pId.substring(0, 5)}`,
              ipAddress: matched ? matched.ipAddress : undefined,
              port: matched ? matched.port : undefined,
            };
          });

          await testPlcConnections(plcList);
        } else {
          setPlcStatuses([]);
        }
      } catch {
        const summaryTest = testDefinitions.find((t) => t.id === id) || null;
        setSelectedTest(summaryTest);
      }
    },
    [testDefinitions, testPlcConnections]
  );

  /**
   * Inicia la sesión de ejecución de un test.
   */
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

  /**
   * Registra la evaluación de un checkpoint.
   */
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
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al registrar resultado del checkpoint.'));
      } finally {
        setIsLoading(false);
      }
    },
    [currentExecution]
  );

  /**
   * Lee la variable de un PLC en tiempo real y evalúa el criterio de aceptación.
   */
  const readAndEvaluatePlcVariable = useCallback(
    async (
      plcId: string,
      variableAddress: string,
      standardType?: string,
      val1?: string,
      val2?: string,
      onLiveValue?: (val: string) => void
    ) => {
      setIsPollingPlc(true);
      const startTime = Date.now();
      const maxDuration = 10000; // 10 segundos máximo polling

      while (Date.now() - startTime < maxDuration) {
        try {
          const res = await readPlcVariableService.execute(plcId, variableAddress);
          if (res && res.value !== null && res.value !== undefined) {
            onLiveValue?.(res.value);
          }
          const isPassed = evaluateStandard(res.value, standardType, val1, val2);
          if (isPassed) {
            const timeTakenMs = Date.now() - startTime;
            setIsPollingPlc(false);
            return { value: res.value, timeTakenMs };
          }
        } catch {
          // Polling continuo hasta timeout
        }
        await new Promise((r) => setTimeout(r, 1000));
      }
      const totalTimeMs = Date.now() - startTime;
      setIsPollingPlc(false);
      return { value: null, timeTakenMs: totalTimeMs };
    },
    []
  );

  /**
   * Finaliza la sesión de prueba.
   */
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

  /**
   * Aborta la sesión de prueba activa.
   */
  const abortExecutionSession = useCallback(async () => {
    if (!currentExecution) return null;
    setIsLoading(true);
    try {
      const aborted = await abortExecutionSessionService.execute(currentExecution.id);
      setCurrentExecution(aborted);
      return aborted;
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al abortar el test.'));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [currentExecution]);

  /**
   * Agrega un nuevo auxiliar creado dinámicamente.
   */
  const addCreatedAuxiliary = useCallback((newAux: { id: string; fullName: string }) => {
    setAuxiliaryOptions((prev) => [...prev, newAux]);
    setSelectedAuxiliaryIds((prev) => [...prev, newAux.id]);
  }, []);

  return {
    currentExecution,
    activeStepIndex,
    setActiveStepIndex,
    plcStatuses,
    isTestingPlcs,
    isPollingPlc,
    isLoading,
    error,
    testDefinitions,
    selectedTestId,
    selectedTest,
    auxiliaryOptions,
    selectedAuxiliaryIds,
    setSelectedAuxiliaryIds,
    loadTestDefinitions,
    loadAuxiliaryOptions,
    selectTest,
    testPlcConnections,
    startExecutionSession,
    recordResult,
    readAndEvaluatePlcVariable,
    completeExecutionSession,
    abortExecutionSession,
    addCreatedAuxiliary,
  };
};
