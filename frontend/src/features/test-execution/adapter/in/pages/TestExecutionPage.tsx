import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';
import { useTestExecution } from '../hooks/useTestExecution';
import { PlcConnectionIndicator } from '../components/PlcConnectionIndicator';
import { CheckpointExecutionCard } from '../components/CheckpointExecutionCard';
import { InlineAuxiliaryModal } from '../components/InlineAuxiliaryModal';
import { ExecutionSummaryModal } from '../components/ExecutionSummaryModal';
import { ConfirmModal } from '../../../../common/adapter/in/ui/ConfirmModal';
import { Page } from '../../../../layout/adapter/in/ui/Page';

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
  FiAlertOctagon,
} from 'react-icons/fi';

export const TestExecutionPage: React.FC = () => {
  // Store de Autenticación para obtener el operador activo
  const { userId, username, fullName } = useAuthStore();

  // Custom Hook principal para orquestación del Módulo de Ejecución de Test
  const {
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
    startExecutionSession,
    recordResult,
    readAndEvaluatePlcVariable,
    completeExecutionSession,
    abortExecutionSession,
    addCreatedAuxiliary,
  } = useTestExecution();

  // Estados de modales secundarios
  const [isInlineAuxModalOpen, setIsInlineAuxModalOpen] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);
  const [isAbortConfirmModalOpen, setIsAbortConfirmModalOpen] = useState<boolean>(false);

  // Fecha y hora formateada en tiempo real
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

  // Carga inicial de datos utilizando las funciones expuestas por el Hook
  useEffect(() => {
    loadTestDefinitions();
    loadAuxiliaryOptions();
  }, [loadTestDefinitions, loadAuxiliaryOptions]);

  const operatorFullName = fullName || username || 'Operador Actual';

  /**
   * Handler: handleSelectTest
   * Invocado por: `<select>` de Selección de Test de Prueba
   * Acción: Ejecuta 'selectTest' a través del hook useTestExecution (obtiene detalles y verifica PLCs)
   */
  const handleSelectTest = (id: string) => {
    selectTest(id);
  };

  /**
   * Handler: handleTestPlcClick
   * Invocado por: Componente `<PlcConnectionIndicator />` al hacer clic en re-probar conexiones
   * Acción: Re-prueba la conectividad Modbus TCP refrescando los metadatos de los PLCs asignados
   */
  const handleTestPlcClick = () => {
    if (selectedTest) {
      selectTest(selectedTest.id);
    }
  };

  /**
   * Handler: handleStartSession
   * Invocado por: Botón "Iniciar Test de Prueba" en el formulario de configuración inicial
   * Acción: Ejecuta 'startExecutionSession' (StartExecutionSessionService) creando la sesión en Backend
   */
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
      // Manejado en el hook useTestExecution
    }
  };

  /**
   * Handler: handleAuxiliaryCreated
   * Invocado por: Modal `<InlineAuxiliaryModal />` al registrar un nuevo auxiliar dinámicamente
   * Acción: Ejecuta 'addCreatedAuxiliary' del hook para agregar y seleccionar el nuevo auxiliar
   */
  const handleAuxiliaryCreated = (newAux: { id: string; fullName: string }) => {
    addCreatedAuxiliary(newAux);
  };

  const currentCheckpoint = currentExecution?.checkpointResults[activeStepIndex];

  /**
   * Handler: handleRecordResult
   * Invocado por: Componente `<CheckpointExecutionCard />` al hacer clic en "APROBAR" o "REPROBAR"
   * Acción: Registra el resultado con 'recordResult' y completa automáticamente si es el último checkpoint
   */
  const handleRecordResult = async (
    status: 'PASSED' | 'FAILED',
    comment: string,
    measuredVal?: string,
    retryCount = 0
  ) => {
    if (!currentCheckpoint) return;
    await recordResult(currentCheckpoint.checkpointId, status, comment, measuredVal, retryCount);

    if (currentExecution && activeStepIndex === currentExecution.checkpointResults.length - 1) {
      const completed = await completeExecutionSession();
      if (completed) {
        setIsSummaryModalOpen(true);
      }
    }
  };

  /**
   * Handler: handleReadPlc
   * Invocado por: Componente `<CheckpointExecutionCard />` al consultar la lectura de una variable PLC
   * Acción: Ejecuta 'readAndEvaluatePlcVariable' (ReadPlcVariableService) con polling de hasta 10s
   */
  const handleReadPlc = async (onLiveValue?: (val: string) => void) => {
    if (!currentCheckpoint || !currentCheckpoint.mappedPlcId) return null;
    return await readAndEvaluatePlcVariable(
      currentCheckpoint.mappedPlcId,
      currentCheckpoint.variableAddress || 'R100',
      currentCheckpoint.targetStandardType || undefined,
      currentCheckpoint.targetValue1 || undefined,
      currentCheckpoint.targetValue2 || undefined,
      onLiveValue
    );
  };

  /**
   * Handler: handleAbortClick
   * Invocado por: Botón "Abortar Test" en la barra de ejecución
   * Acción: Abre el modal de confirmación para abortar la sesión
   */
  const handleAbortClick = () => {
    setIsAbortConfirmModalOpen(true);
  };

  /**
   * Handler: handleConfirmAbort
   * Invocado por: Componente ConfirmModal al confirmar la acción
   * Acción: Ejecuta 'abortExecutionSession' para cancelar la prueba activa
   */
  const handleConfirmAbort = async () => {
    setIsAbortConfirmModalOpen(false);
    const aborted = await abortExecutionSession();
    if (aborted) {
      setIsSummaryModalOpen(true);
    }
  };

  const canStartTest =
    selectedTest !== null &&
    (plcStatuses.length === 0 || plcStatuses.every((s) => s.connected));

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

      {/* SETUP PHASE (Si no hay ejecución activa) */}
      {!currentExecution ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Izquierda: Formulario de Configuración */}
          <div className="lg:col-span-2 space-y-6 bg-gray-800/80 border border-gray-700 p-6 rounded-2xl shadow-xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-gray-700 pb-3">
              <FiCheckSquare className="w-5 h-5 text-indigo-400" /> Selección y Configuración del Test
            </h3>

            {/* Selección de Test */}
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

            {/* Fecha y Operador Auto-rellenados */}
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

            {/* Selección de Operadores Auxiliares */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-gray-300 flex items-center gap-1">
                  <FiUsers className="w-3.5 h-3.5 text-indigo-400" /> Operadores Auxiliares (Opcional)
                </label>
                <button
                  type="button"
                  onClick={() => setIsInlineAuxModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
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

            {/* Indicadores de Conexión PLC */}
            <PlcConnectionIndicator
              plcStatuses={plcStatuses}
              onTestConnections={handleTestPlcClick}
              isTestingAll={isTestingPlcs}
            />

            {/* Botón de Inicio */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleStartSession}
                disabled={!canStartTest || isLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-black text-sm tracking-wider uppercase shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <FiPlay className="w-5 h-5 fill-current" />
                {isLoading ? 'Iniciando Prueba...' : 'Iniciar Test de Prueba'}
              </button>
            </div>
          </div>

          {/* Columna Derecha: Previsualización del Test Seleccionado */}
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
        /* WIZARD DE EJECUCIÓN PASO A PASO */
        <div className="space-y-6">
          {/* Barra de Progreso y Abortar */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300 font-semibold">
              <span>Progreso de la Ejecución</span>
              <div className="flex items-center gap-4">
                <span>
                  {activeStepIndex + 1} de {currentExecution.checkpointResults.length} Checkpoints
                </span>
                <button
                  type="button"
                  onClick={handleAbortClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-800 text-xs font-bold transition-all cursor-pointer"
                >
                  <FiAlertOctagon className="w-3.5 h-3.5" /> Abortar Test
                </button>
              </div>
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

          {/* Tarjeta de Checkpoint Activo */}
          {currentCheckpoint && (
            <CheckpointExecutionCard
              key={currentCheckpoint.checkpointId || activeStepIndex}
              checkpoint={currentCheckpoint}
              index={activeStepIndex}
              total={currentExecution.checkpointResults.length}
              onRecordResult={handleRecordResult}
              onReadPlcVariable={handleReadPlc}
              isPollingPlc={isPollingPlc}
              onNextCheckpoint={() => {
                if (activeStepIndex < currentExecution.checkpointResults.length - 1) {
                  setActiveStepIndex((i) => i + 1);
                }
              }}
              isLastCheckpoint={activeStepIndex === currentExecution.checkpointResults.length - 1}
            />
          )}

          {/* Botones de Navegación del Wizard */}
          <div className="flex justify-between items-center">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold border border-gray-700 disabled:opacity-40 cursor-pointer"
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold border border-gray-700 disabled:opacity-40 cursor-pointer"
            >
              Siguiente Checkpoint <FiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modales Secundarios */}
      <InlineAuxiliaryModal
        isOpen={isInlineAuxModalOpen}
        onClose={() => setIsInlineAuxModalOpen(false)}
        onAuxiliaryCreated={handleAuxiliaryCreated}
      />

      <ExecutionSummaryModal
        isOpen={isSummaryModalOpen}
        onClose={() => {
          setIsSummaryModalOpen(false);
          window.location.reload();
        }}
        execution={currentExecution}
      />

      <ConfirmModal
        isOpen={isAbortConfirmModalOpen}
        title="Abortar Prueba de Ejecución"
        message="¿Está seguro de que desea abortar la prueba en curso? Esta acción cancelará la ejecución y la registrará como ABORTADA."
        onConfirm={handleConfirmAbort}
        onCancel={() => setIsAbortConfirmModalOpen(false)}
      />
    </Page>
  );
};
