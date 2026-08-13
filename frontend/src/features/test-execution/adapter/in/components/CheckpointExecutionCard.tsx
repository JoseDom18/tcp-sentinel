import React, { useState } from 'react';
import type { ExecutionCheckpointResult } from '../../../domain/types';
import { STANDARD_TYPE_LABELS, type StandardType } from '../../../../test-config-management/domain/EvaluationStandard';
import { PreReadingTimerModal } from './PreReadingTimerModal';

import { FiCpu, FiCheck, FiX, FiClock, FiRefreshCw, FiAlertTriangle, FiMessageSquare } from 'react-icons/fi';

interface CheckpointExecutionCardProps {
  checkpoint: ExecutionCheckpointResult;
  index: number;
  total: number;
  onRecordResult: (status: 'PASSED' | 'FAILED', comment: string, measuredVal?: string, retryCount?: number) => void;
  onOpenTimerModal?: () => void;
  onReadPlcVariable: () => Promise<string | null>;
  isPollingPlc: boolean;
}

export const CheckpointExecutionCard: React.FC<CheckpointExecutionCardProps> = ({
  checkpoint,
  index,
  total,
  onRecordResult,
  onReadPlcVariable,
  isPollingPlc,
}) => {
  const [userComment, setUserComment] = useState<string>(checkpoint.userComment || '');
  const [readFailTimeout, setReadFailTimeout] = useState<boolean>(false);
  const [currentRetries, setCurrentRetries] = useState<number>(checkpoint.retryCount || 0);
  const [isTimerModalOpen, setIsTimerModalOpen] = useState<boolean>(false);

  const handleManualPass = () => {
    onRecordResult('PASSED', userComment, checkpoint.measuredValue || 'MANUAL_OK', currentRetries);
  };

  const handleManualFail = () => {
    onRecordResult('FAILED', userComment, checkpoint.measuredValue || 'MANUAL_FAIL', currentRetries);
  };

  const handleExecutePlcRead = async () => {
    setReadFailTimeout(false);
    const val = await onReadPlcVariable();
    if (!val) {
      setReadFailTimeout(true);
      setCurrentRetries((r) => r + 1);
    } else {
      onRecordResult('PASSED', userComment, val, currentRetries);
    }
  };

  const handleTimerComplete = () => {
    setIsTimerModalOpen(false);
    handleExecutePlcRead();
  };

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
            checkpoint.resultStatus === 'PASSED'
              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              : checkpoint.resultStatus === 'FAILED'
              ? 'bg-red-950 text-red-400 border border-red-800'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          {checkpoint.resultStatus === 'PASSED'
            ? 'Exitoso'
            : checkpoint.resultStatus === 'FAILED'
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
            <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
              Control de Lectura de Variable PLC
            </span>
            <button
              type="button"
              onClick={() => setIsTimerModalOpen(true)}
              disabled={isPollingPlc}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all disabled:opacity-50"
            >
              <FiClock className="w-3.5 h-3.5" /> Temporizador Pre-Lectura
            </button>
          </div>

          {checkpoint.measuredValue && (
            <div className="p-3 bg-gray-900 rounded-lg border border-gray-700 flex items-center justify-between">
              <span className="text-xs text-gray-400">Lectura Obtenida:</span>
              <span className="text-sm font-mono font-bold text-emerald-400">
                {checkpoint.measuredValue}
              </span>
            </div>
          )}

          {readFailTimeout && (
            <div className="p-4 bg-red-950/60 border border-red-800 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400">
                <FiAlertTriangle className="w-4 h-4" />
                No se cumplió el criterio del estándar tras 10 segundos de lectura.
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExecutePlcRead}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold"
                >
                  <FiRefreshCw className="w-3.5 h-3.5" /> Reintentar Lectura
                </button>
                <button
                  type="button"
                  onClick={handleManualFail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-semibold"
                >
                  Continuar con Checkpoint Fallido
                </button>
              </div>
            </div>
          )}

          {!readFailTimeout && (
            <button
              type="button"
              onClick={handleExecutePlcRead}
              disabled={isPollingPlc}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <FiRefreshCw className={`w-4 h-4 ${isPollingPlc ? 'animate-spin' : ''}`} />
              {isPollingPlc ? 'Evaluando PLC (10s máx)...' : 'Leer y Evaluar Variable PLC'}
            </button>
          )}
        </div>
      )}

      {/* Optional User Comment */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-gray-300 flex items-center gap-1">
          <FiMessageSquare className="w-3.5 h-3.5 text-gray-400" /> Comentario / Observaciones (Opcional)
        </label>
        <textarea
          rows={2}
          value={userComment}
          onChange={(e) => setUserComment(e.target.value)}
          placeholder="Añada cualquier detalle sobre el resultado de esta prueba..."
          className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Manual Actions (Exitoso / Fallido) - Only for non-PLC manual checkpoints */}
      {!checkpoint.isPlcRequired && (
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-700">
          <button
            type="button"
            onClick={handleManualFail}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-800 text-xs font-bold transition-all"
          >
            <FiX className="w-4 h-4" /> Fallido
          </button>
          <button
            type="button"
            onClick={handleManualPass}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition-all"
          >
            <FiCheck className="w-4 h-4" /> Exitoso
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

