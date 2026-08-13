import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';
import { useTestExecution } from '../hooks/useTestExecution';
import { PlcConnectionIndicator } from '../components/PlcConnectionIndicator';
import { PreReadingTimerModal } from '../components/PreReadingTimerModal';
import { CheckpointExecutionCard } from '../components/CheckpointExecutionCard';
import { InlineAuxiliaryModal } from '../components/InlineAuxiliaryModal';
import { ExecutionSummaryModal } from '../components/ExecutionSummaryModal';
import type { TestDefinition } from '../../../../test-config-management/domain/types';
import { Page } from '../../../../layout/adapter/in/ui/Page';
import { getTestDefinitionsService } from '../../../../test-config-management/application/service/GetTestDefinitionsService';
import { getTestDefinitionByIdService } from '../../../../test-config-management/application/service/GetTestDefinitionByIdService';
import { listAuxiliariesService } from '../../../../auxiliary/application/service/ListAuxiliariesService';

import {
  FiCheckSquare,
  FiUser,
  FiCalendar,
  FiUsers,
  FiUserPlus,
  FiPlay,
  FiArrowLeft,
  FiArrowRight,
  FiEye,
} from 'react-icons/fi';

export const TestExecutionPage: React.FC = () => {
  const { userId, username, fullName } = useAuthStore();
  const {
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
  } = useTestExecution();

  // Test definitions list for selection
  const [testDefinitions, setTestDefinitions] = useState<TestDefinition[]>([]);
  const [selectedTestId, setSelectedTestId] = useState<string>('');
  const [selectedTest, setSelectedTest] = useState<TestDefinition | null>(null);

  // Auxiliaries list
  const [auxiliaryOptions, setAuxiliaryOptions] = useState<{ id: string; fullName: string }[]>([]);
  const [selectedAuxiliaryIds, setSelectedAuxiliaryIds] = useState<string[]>([]);

  // Modals state
  const [isInlineAuxModalOpen, setIsInlineAuxModalOpen] = useState<boolean>(false);
  const [isTimerModalOpen, setIsTimerModalOpen] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);

  // Auto-filled date & operator (with date, hours, and minutes)
  const [currentDateFormatted, setCurrentDateFormatted] = useState<string>(() =>
    new Date().toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateFormatted(
        new Date().toLocaleString('es-ES', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const operatorFullName = fullName || username || 'Operador Actual';


  useEffect(() => {
    // Load active test definitions via hexagonal application service
    getTestDefinitionsService
      .execute()
      .then((defs) => setTestDefinitions(defs.filter((t) => t.status === 'ACTIVE')))
      .catch(() => {});

    // Load registered auxiliaries via hexagonal application service
    listAuxiliariesService
      .execute()
      .then((auxList) =>
        setAuxiliaryOptions(
          auxList.map((a) => ({ id: a.id, fullName: a.fullName }))
        )
      )
      .catch(() => {});
  }, []);



  const handleSelectTest = async (id: string) => {
    setSelectedTestId(id);
    if (!id) {
      setSelectedTest(null);
      return;
    }
    try {
      const fullTest = await getTestDefinitionByIdService.execute(id);
      setSelectedTest(fullTest);
      if (fullTest && fullTest.assignedPlcIds && fullTest.assignedPlcIds.length > 0) {
        const plcList = fullTest.assignedPlcIds.map((pId) => ({ id: pId, name: `PLC-${pId.substring(0, 5)}` }));
        testPlcConnections(plcList);
      }
    } catch {
      const summaryTest = testDefinitions.find((t) => t.id === id) || null;
      setSelectedTest(summaryTest);
    }
  };

  const handleTestPlcClick = () => {
    if (selectedTest && selectedTest.assignedPlcIds) {
      const plcList = selectedTest.assignedPlcIds.map((pId) => ({ id: pId, name: `PLC-${pId.substring(0, 5)}` }));
      testPlcConnections(plcList);
    }
  };

  const canStartTest =
    selectedTest !== null &&
    (plcStatuses.length === 0 || plcStatuses.every((s) => s.connected));

  const handleStartSession = async () => {
    if (!selectedTest) return;
    try {
      await startExecutionSession({
        testDefinitionId: selectedTest.id,
        operatorId: userId || '00000000-0000-0000-0000-000000000001',
        operatorName: operatorFullName,
        auxiliaryIds: selectedAuxiliaryIds,
      });

    } catch {
      // error handled in hook
    }
  };

  const handleAuxiliaryCreated = (newAux: { id: string; fullName: string }) => {
    setAuxiliaryOptions((prev) => [...prev, newAux]);
    setSelectedAuxiliaryIds((prev) => [...prev, newAux.id]);
  };

  const currentCheckpoint = currentExecution?.checkpointResults[activeStepIndex];

  const handleRecordResult = async (
    status: 'PASSED' | 'FAILED',
    comment: string,
    measuredVal?: string,
    retryCount = 0
  ) => {
    if (!currentCheckpoint) return;
    await recordResult(currentCheckpoint.checkpointId, status, comment, measuredVal, retryCount);

    // If this was the last checkpoint, auto complete execution
    if (currentExecution && activeStepIndex === currentExecution.checkpointResults.length - 1) {
      const completed = await completeExecutionSession();
      if (completed) {
        setIsSummaryModalOpen(true);
      }
    }
  };

  const handleReadPlc = async () => {
    if (!currentCheckpoint || !currentCheckpoint.mappedPlcId) return null;
    return await readAndEvaluatePlcVariable(
      currentCheckpoint.mappedPlcId,
      currentCheckpoint.variableAddress || 'R100',
      currentCheckpoint.targetStandardType || undefined,
      currentCheckpoint.targetValue1 || undefined,
      currentCheckpoint.targetValue2 || undefined
    );
  };

  return (
    <Page
      title="Módulo de Ejecución de Test"
      description="Módulo principal para la realización y evaluación de pruebas operativas TCP Sentinel."
      variant="red-fade"
    >


      {error && (
        <div className="p-4 text-xs font-semibold text-red-400 bg-red-950/60 border border-red-800 rounded-xl">
          {error}
        </div>
      )}

      {/* SETUP PHASE (If no execution active) */}
      {!currentExecution ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Form setup */}
          <div className="lg:col-span-2 space-y-6 bg-gray-800/80 border border-gray-700 p-6 rounded-2xl shadow-xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-gray-700 pb-3">
              <FiCheckSquare className="w-5 h-5 text-indigo-400" /> Selección y Configuración del Test
            </h3>

            {/* Test select */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Seleccionar Test a Ejecutar *
              </label>
              <select
                value={selectedTestId}
                onChange={(e) => handleSelectTest(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">-- Seleccionar un Test de la Lista --</option>
                {testDefinitions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} (v{t.version})
                  </option>
                ))}
              </select>
            </div>

            {/* Auto-filled Date & Operator */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5" /> Fecha de Ejecución (Auto-rellenada)
                </label>
                <input
                  type="text"
                  readOnly
                  value={currentDateFormatted}
                  className="w-full bg-gray-900/60 border border-gray-700 text-indigo-300 rounded-xl px-3 py-2 text-xs font-medium cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 flex items-center gap-1">
                  <FiUser className="w-3.5 h-3.5" /> Operador Responsable (Auto-rellenado)
                </label>
                <input
                  type="text"
                  readOnly
                  value={operatorFullName}
                  className="w-full bg-gray-900/60 border border-gray-700 text-indigo-300 rounded-xl px-3 py-2 text-xs font-semibold cursor-not-allowed"
                />
              </div>
            </div>

            {/* Auxiliaries Select */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-gray-300 flex items-center gap-1">
                  <FiUsers className="w-3.5 h-3.5 text-indigo-400" /> Operadores Auxiliares (Opcional)
                </label>
                <button
                  type="button"
                  onClick={() => setIsInlineAuxModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <FiUserPlus className="w-3.5 h-3.5" /> Dar de alta nuevo auxiliar
                </button>
              </div>
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-3 max-h-36 overflow-y-auto space-y-2">
                {auxiliaryOptions.length === 0 ? (
                  <span className="text-xs text-gray-500 italic">No hay auxiliares registrados.</span>
                ) : (
                  auxiliaryOptions.map((aux) => (
                    <label key={aux.id} className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedAuxiliaryIds.includes(aux.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedAuxiliaryIds((prev) => [...prev, aux.id]);
                          } else {
                            setSelectedAuxiliaryIds((prev) => prev.filter((id) => id !== aux.id));
                          }
                        }}
                        className="w-4 h-4 text-indigo-600 rounded border-gray-700 focus:ring-indigo-500"
                      />
                      {aux.fullName}
                    </label>
                  ))
                )}
              </div>
            </div>

            {/* PLC Connection status */}
            <PlcConnectionIndicator
              plcStatuses={plcStatuses}
              onTestConnections={handleTestPlcClick}
              isTestingAll={isTestingPlcs}
            />

            {/* Start execution button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleStartSession}
                disabled={!canStartTest || isLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-black text-sm tracking-wider uppercase shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiPlay className="w-5 h-5 fill-current" />
                {isLoading ? 'Iniciando Prueba...' : 'Iniciar Test de Prueba'}
              </button>
            </div>
          </div>

          {/* Right Column: Preview of selected test */}
          <div className="bg-gray-800/80 border border-gray-700 p-6 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-gray-700 pb-3">
              <FiEye className="w-5 h-5 text-indigo-400" /> Previsualización del Test
            </h3>

            {!selectedTest ? (
              <div className="p-8 text-center text-xs text-gray-400 italic">
                Seleccione un test de la lista para ver el desglose de preguntas y parámetros.
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white">{selectedTest.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{selectedTest.description || 'Sin descripción'}</p>
                </div>

                <div className="p-3 bg-gray-900 rounded-xl border border-gray-700 text-xs space-y-1 text-gray-300">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Versión:</span>
                    <span className="font-semibold text-white">v{selectedTest.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Checkpoints:</span>
                    <span className="font-semibold text-indigo-300">
                      {selectedTest.checkpoints?.length || 0}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase text-gray-400">Lista de Checkpoints</span>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {selectedTest.checkpoints?.map((chk) => (
                      <div
                        key={chk.id || chk.sequenceOrder}
                        className="p-3 bg-gray-900/70 border border-gray-700/60 rounded-xl text-xs space-y-1"
                      >
                        <div className="font-semibold text-white">
                          #{chk.sequenceOrder} - {chk.prompt}
                        </div>
                        <span
                          className={`inline-block text-[10px] px-2 py-0.5 rounded font-bold ${
                            chk.isPlcRequired
                              ? 'bg-amber-950 text-amber-400 border border-amber-800'
                              : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          }`}
                        >
                          {chk.isPlcRequired ? 'Requiere PLC' : 'Manual'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* STEP-BY-STEP CHECKPOINT EXECUTION WIZARD */
        <div className="space-y-6">
          {/* Progress bar */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 shadow-xl space-y-2">
            <div className="flex justify-between text-xs text-gray-300 font-semibold">
              <span>Progreso de la Ejecución</span>
              <span>
                {activeStepIndex + 1} de {currentExecution.checkpointResults.length} Checkpoints
              </span>
            </div>
            <div className="w-full bg-gray-900 rounded-full h-3 overflow-hidden border border-gray-700">
              <div
                className="bg-gradient-to-r from-indigo-500 to-blue-500 h-3 transition-all duration-300 rounded-full"
                style={{
                  width: `${
                    ((activeStepIndex + 1) / currentExecution.checkpointResults.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Active Checkpoint Card */}
          {currentCheckpoint && (
            <CheckpointExecutionCard
              checkpoint={currentCheckpoint}
              index={activeStepIndex}
              total={currentExecution.checkpointResults.length}
              onRecordResult={handleRecordResult}
              onOpenTimerModal={() => setIsTimerModalOpen(true)}
              onReadPlcVariable={handleReadPlc}
              isPollingPlc={isPollingPlc}
            />
          )}

          {/* Wizard step navigation buttons */}
          <div className="flex justify-between items-center">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold border border-gray-700 disabled:opacity-40"
            >
              <FiArrowLeft className="w-4 h-4" /> Checkpoint Anterior
            </button>

            <button
              type="button"
              disabled={activeStepIndex === currentExecution.checkpointResults.length - 1}
              onClick={() =>
                setActiveStepIndex((i) =>
                  Math.min(currentExecution.checkpointResults.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold border border-gray-700 disabled:opacity-40"
            >
              Siguiente Checkpoint <FiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <InlineAuxiliaryModal
        isOpen={isInlineAuxModalOpen}
        onClose={() => setIsInlineAuxModalOpen(false)}
        onAuxiliaryCreated={handleAuxiliaryCreated}
      />

      <PreReadingTimerModal
        isOpen={isTimerModalOpen}
        onClose={() => setIsTimerModalOpen(false)}
        onTimerComplete={() => setIsTimerModalOpen(false)}
      />

      <ExecutionSummaryModal
        isOpen={isSummaryModalOpen}
        onClose={() => {
          setIsSummaryModalOpen(false);
          window.location.reload();
        }}
        execution={currentExecution}
      />
    </Page>
  );
};

