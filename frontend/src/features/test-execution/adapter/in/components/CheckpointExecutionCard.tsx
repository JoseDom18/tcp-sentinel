import React, { useState, useEffect } from 'react';
import type { ExecutionCheckpointResult } from '../../../domain/types';
import { STANDARD_TYPE_LABELS, type StandardType } from '../../../../test-config-management/domain/EvaluationStandard';
import { PreReadingTimerModal } from './PreReadingTimerModal';

import {
  FiCpu,
  FiCheck,
  FiX,
  FiClock,
  FiRefreshCw,
  FiAlertTriangle,
  FiMessageSquare,
  FiCheckCircle,
  FiArrowRight,
  FiActivity,
} from 'react-icons/fi';

interface CheckpointExecutionCardProps {
  checkpoint: ExecutionCheckpointResult;
  index: number;
  total: number;
  onRecordResult: (status: 'PASSED' | 'FAILED', comment: string, measuredVal?: string, retryCount?: number) => Promise<void> | void;
  onOpenTimerModal?: () => void;
  onReadPlcVariable: (
    onLiveValue?: (val: string) => void
  ) => Promise<{ value: string | null; timeTakenMs: number } | null>;
  isPollingPlc: boolean;
  onNextCheckpoint?: () => void;
  isLastCheckpoint?: boolean;
}

export const CheckpointExecutionCard: React.FC<CheckpointExecutionCardProps> = ({
  checkpoint,
  index,
  total,
  onRecordResult,
  onReadPlcVariable,
  isPollingPlc,
  onNextCheckpoint,
  isLastCheckpoint,
}) => {
  const [userComment, setUserComment] = useState<string>(checkpoint.userComment || '');
  const [readFailTimeout, setReadFailTimeout] = useState<boolean>(false);
  const [currentRetries, setCurrentRetries] = useState<number>(checkpoint.retryCount || 0);
  const [isTimerModalOpen, setIsTimerModalOpen] = useState<boolean>(false);

  // Real-time live reading feedback & result metrics
  const [liveValue, setLiveValue] = useState<string | null>(null);
  const [capturedValue, setCapturedValue] = useState<string | null>(checkpoint.measuredValue || null);
  const [elapsedTimeSec, setElapsedTimeSec] = useState<string | null>(null);
  const [pendingStatus, setPendingStatus] = useState<'PASSED' | 'FAILED' | null>(
    checkpoint.resultStatus ? (checkpoint.resultStatus as 'PASSED' | 'FAILED') : null
  );
  const [isSubmittingNext, setIsSubmittingNext] = useState<boolean>(false);

  // Reset ALL local transient state whenever checkpoint changes
  useEffect(() => {
    setUserComment(checkpoint.userComment || '');
    setReadFailTimeout(false);
    setCurrentRetries(checkpoint.retryCount || 0);
    setIsTimerModalOpen(false);
    setLiveValue(null);
    setCapturedValue(checkpoint.measuredValue || null);
    setElapsedTimeSec(null);
    setPendingStatus(checkpoint.resultStatus ? (checkpoint.resultStatus as 'PASSED' | 'FAILED') : null);
    setIsSubmittingNext(false);
  }, [checkpoint.checkpointId, checkpoint.sequenceOrder, checkpoint.resultStatus, checkpoint.measuredValue]);

  const handleExecutePlcRead = async () => {
    setReadFailTimeout(false);
    setLiveValue(null);
    setCapturedValue(null);
    setElapsedTimeSec(null);
    setPendingStatus(null);

    const result = await onReadPlcVariable((liveVal) => {
      setLiveValue(liveVal);
    });

    if (!result || !result.value) {
      setReadFailTimeout(true);
      setCurrentRetries((r) => r + 1);
    } else {
      const timeSec = (result.timeTakenMs / 1000).toFixed(1) + 's';
      setCapturedValue(result.value);
      setElapsedTimeSec(timeSec);
      setPendingStatus('PASSED');
      // DOES NOT AUTO-ADVANCE! The user stays on the page to review & add comments.
    }
  };

  const handleSelectManualStatus = (status: 'PASSED' | 'FAILED') => {
    setPendingStatus(status);
  };

  const handleConfirmAndContinue = async () => {
    const statusToRecord = pendingStatus || (readFailTimeout ? 'FAILED' : 'PASSED');
    const valToRecord = capturedValue || liveValue || checkpoint.measuredValue || (statusToRecord === 'PASSED' ? 'OK' : 'FAIL');

    setIsSubmittingNext(true);
    try {
      await onRecordResult(statusToRecord, userComment, valToRecord, currentRetries);
      if (onNextCheckpoint) {
        onNextCheckpoint();
      }
    } finally {
      setIsSubmittingNext(false);
    }
  };

  const handleTimerComplete = () => {
    setIsTimerModalOpen(false);
    handleExecutePlcRead();
  };

  const isCompletedPassed = pendingStatus === 'PASSED' || (checkpoint.resultStatus === 'PASSED' && !readFailTimeout);
  const isCompletedFailed = pendingStatus === 'FAILED' || (checkpoint.resultStatus === 'FAILED' && !isCompletedPassed);

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl space-y-6">
      {/* Header step counter */}
      <div className="flex items-center justify-between border-b border-gray-700 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600 text-white font-black text-sm">
            #{checkpoint.sequenceOrder}
          </span>
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-indigo-400">
              Pregunta / Checkpoint {index + 1} de {total}
            </h3>
            <span className="text-xs text-gray-400">
              {checkpoint.isPlcRequired ? 'Requisito Automatizado por PLC' : 'Verificación Manual por Operador'}
            </span>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            isCompletedPassed
              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              : isCompletedFailed
              ? 'bg-red-950 text-red-400 border border-red-800'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          {isCompletedPassed
            ? 'Exitoso'
            : isCompletedFailed
            ? 'Fallido'
            : 'Pendiente'}
        </span>
      </div>

      {/* Prompt / Question body */}
      <div className="bg-gray-900/80 p-5 rounded-xl border border-gray-700/60 space-y-2">
        <h4 className="text-lg font-bold text-white leading-relaxed">
          {checkpoint.checkpointPrompt}
        </h4>
        {checkpoint.isPlcRequired && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-medium">
              <FiCpu className="w-3.5 h-3.5" /> PLC: {checkpoint.plcName || 'Asignado'}
            </span>
            {checkpoint.targetStandardType && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-950 text-blue-300 border border-blue-800 font-medium">
                Regla: {STANDARD_TYPE_LABELS[checkpoint.targetStandardType as StandardType] || checkpoint.targetStandardType}
                {checkpoint.targetValue1 ? ` (${checkpoint.targetValue1}${checkpoint.targetValue2 ? ' - ' + checkpoint.targetValue2 : ''})` : ''}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Automated PLC Section */}
      {checkpoint.isPlcRequired && (
        <div className="bg-indigo-950/30 border border-indigo-800/60 rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <FiCpu className="w-4 h-4 text-indigo-400" /> Control de Lectura de Variable PLC
            </span>
            <button
              type="button"
              onClick={() => setIsTimerModalOpen(true)}
              disabled={isPollingPlc || isCompletedPassed}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all disabled:opacity-50 cursor-pointer"
            >
              <FiClock className="w-3.5 h-3.5" /> Temporizador Pre-Lectura
            </button>
          </div>

          {/* LIVE POLLING RESPONSE BADGE */}
          {isPollingPlc && (
            <div className="p-3.5 bg-amber-950/40 border border-amber-800/80 rounded-xl flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-2">
                <FiActivity className="w-4 h-4 text-amber-400 animate-spin" />
                <span className="text-xs font-medium text-amber-300">Respondiendo PLC en tiempo real...</span>
              </div>
              {liveValue !== null && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-amber-400">Último Valor:</span>
                  <span className="px-2.5 py-0.5 rounded bg-amber-900/80 text-amber-200 font-mono font-bold text-sm border border-amber-700">
                    {liveValue}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* SUCCESSFUL CHECKPOINT CARD (PASSED) */}
          {isCompletedPassed && (
            <div className="p-4 bg-emerald-950/50 border border-emerald-700/80 rounded-xl space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FiCheckCircle className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h5 className="text-sm font-bold text-emerald-300">¡Evaluación Exitosa con PLC!</h5>
                    <span className="text-xs text-emerald-400/80">La variable cumplió con la regla del estándar. Puede añadir un comentario antes de continuar.</span>
                  </div>
                </div>
                {elapsedTimeSec && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-300 bg-emerald-900/80 px-2.5 py-1 rounded-lg border border-emerald-700">
                    <FiClock className="w-3.5 h-3.5" />
                    <span>Tiempo: {elapsedTimeSec}</span>
                  </div>
                )}
              </div>

              <div className="p-3 bg-gray-900/90 rounded-lg border border-emerald-800/60 flex items-center justify-between">
                <span className="text-xs text-gray-300 font-medium">Valor Capturado del PLC:</span>
                <span className="text-base font-mono font-black text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-700">
                  {capturedValue || checkpoint.measuredValue}
                </span>
              </div>
            </div>
          )}

          {/* TIMEOUT / FAILED STATE CARD */}
          {readFailTimeout && !isCompletedPassed && (
            <div className="p-4 bg-red-950/60 border border-red-800 rounded-xl space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400">
                <FiAlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>No se cumplió el criterio del estándar tras 10 segundos de lectura.</span>
              </div>

              {liveValue !== null && (
                <div className="text-xs text-red-300 bg-red-900/40 p-2 rounded border border-red-800 flex justify-between">
                  <span>Última respuesta registrada:</span>
                  <span className="font-mono font-bold text-red-200">{liveValue}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleExecutePlcRead}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold cursor-pointer"
                >
                  <FiRefreshCw className="w-3.5 h-3.5" /> Reintentar Lectura
                </button>
                <button
                  type="button"
                  onClick={() => setPendingStatus('FAILED')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Marcar como Fallido y Preparar Envío
                </button>
              </div>
            </div>
          )}

          {/* INITIAL READ BUTTON */}
          {!readFailTimeout && !isCompletedPassed && (
            <button
              type="button"
              onClick={handleExecutePlcRead}
              disabled={isPollingPlc}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <FiRefreshCw className={`w-4 h-4 ${isPollingPlc ? 'animate-spin' : ''}`} />
              {isPollingPlc ? 'Evaluando PLC (10s máx)...' : 'Leer y Evaluar Variable PLC'}
            </button>
          )}
        </div>
      )}

      {/* Manual Actions (Exitoso / Fallido) - Only for non-PLC manual checkpoints */}
      {!checkpoint.isPlcRequired && (
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleSelectManualStatus('FAILED')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pendingStatus === 'FAILED'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-800'
            }`}
          >
            <FiX className="w-4 h-4" /> Fallido
          </button>
          <button
            type="button"
            onClick={() => handleSelectManualStatus('PASSED')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pendingStatus === 'PASSED'
                ? 'bg-emerald-600 text-white shadow-lg ring-2 ring-emerald-400'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            <FiCheck className="w-4 h-4" /> Exitoso
          </button>
        </div>
      )}

      {/* Optional User Comment */}
      <div className="space-y-1 pt-2 border-t border-gray-700/80">
        <label className="block text-xs font-medium text-gray-300 flex items-center gap-1">
          <FiMessageSquare className="w-3.5 h-3.5 text-gray-400" /> Comentario / Observaciones (Opcional)
        </label>
        <textarea
          rows={2}
          value={userComment}
          onChange={(e) => setUserComment(e.target.value)}
          placeholder="Añada cualquier detalle sobre el resultado de esta prueba antes de continuar..."
          className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* ACTION BUTTON TO ADVANCE TO NEXT CHECKPOINT OR FINISH */}
      {(pendingStatus !== null || readFailTimeout) && (
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            disabled={isSubmittingNext}
            onClick={handleConfirmAndContinue}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmittingNext ? (
              <span>Guardando...</span>
            ) : isLastCheckpoint ? (
              <>
                <span>Finalizar Evaluación</span> <FiCheck className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Continuar al Siguiente Checkpoint</span> <FiArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Pre-reading Timer Modal */}
      <PreReadingTimerModal
        isOpen={isTimerModalOpen}
        onClose={() => setIsTimerModalOpen(false)}
        onTimerComplete={handleTimerComplete}
      />
    </div>
  );
};
