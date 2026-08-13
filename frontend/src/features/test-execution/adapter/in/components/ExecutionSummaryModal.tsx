import type { TestExecution } from '../../../domain/types';

import { FiCheckCircle, FiXCircle, FiAlertOctagon, FiClock, FiFileText } from 'react-icons/fi';

interface ExecutionSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  execution: TestExecution | null;
}

export const ExecutionSummaryModal: React.FC<ExecutionSummaryModalProps> = ({
  isOpen,
  onClose,
  execution,
}) => {
  if (!isOpen || !execution) return null;

  const isAborted = execution.status === 'ABORTED';
  const isPassed = !isAborted && execution.overallResult === 'PASSED';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-gray-800 border border-gray-700 rounded-3xl max-w-xl w-full p-8 shadow-2xl space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <div
            className={`flex items-center justify-center w-20 h-20 rounded-full ${
              isAborted
                ? 'bg-amber-950/80 text-amber-400 border-2 border-amber-500 shadow-[0_0_30px_#f59e0b]'
                : isPassed
                ? 'bg-emerald-950/80 text-emerald-400 border-2 border-emerald-500 shadow-[0_0_30px_#10b981]'
                : 'bg-red-950/80 text-red-400 border-2 border-red-500 shadow-[0_0_30px_#ef4444]'
            }`}
          >
            {isAborted ? (
              <FiAlertOctagon className="w-10 h-10" />
            ) : isPassed ? (
              <FiCheckCircle className="w-10 h-10" />
            ) : (
              <FiXCircle className="w-10 h-10" />
            )}
          </div>
          <h2 className="text-2xl font-black text-white">
            {isAborted
              ? 'Prueba Abortada por el Operador'
              : isPassed
              ? '¡Prueba Completada Exitosamente!'
              : 'Prueba Completada con Fallos'}
          </h2>
          <p className="text-xs text-gray-400">
            {isAborted
              ? 'La ejecución fue cancelada intencionalmente. Resumen de avance hasta el momento de abortar.'
              : 'Resumen detallado de resultados y métricas del test ejecutado.'}
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-4 gap-3 text-center">
          <div className="bg-gray-900 p-3 rounded-xl border border-gray-700">
            <span className="block text-2xl font-extrabold text-white">{execution.totalCheckpoints}</span>
            <span className="text-[10px] uppercase font-bold text-gray-400">Total</span>
          </div>
          <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-800/60">
            <span className="block text-2xl font-extrabold text-emerald-400">{execution.passedCount}</span>
            <span className="text-[10px] uppercase font-bold text-emerald-300">Buenas</span>
          </div>
          <div className="bg-red-950/40 p-3 rounded-xl border border-red-800/60">
            <span className="block text-2xl font-extrabold text-red-400">{execution.failedCount}</span>
            <span className="text-[10px] uppercase font-bold text-red-300">Malas</span>
          </div>
          <div className="bg-gray-900 p-3 rounded-xl border border-gray-700">
            <span className="block text-2xl font-extrabold text-amber-400">{execution.skippedCount}</span>
            <span className="text-[10px] uppercase font-bold text-amber-300">Omitidas</span>
          </div>
        </div>

        {/* Session details */}
        <div className="bg-gray-900/60 p-4 rounded-xl border border-gray-700/60 space-y-2 text-xs text-gray-300">
          <div className="flex justify-between">
            <span className="text-gray-400">Operador Principal:</span>
            <span className="font-semibold text-white">{execution.operatorName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Duración Total:</span>
            <span className="font-semibold text-white flex items-center gap-1">
              <FiClock className="w-3.5 h-3.5 text-indigo-400" />
              {execution.executionDurationSeconds || 0} segundos
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Fecha / Hora:</span>
            <span className="font-semibold text-white">{new Date(execution.startedAt).toLocaleString('es-ES')}</span>
          </div>
          {execution.auxiliaries && execution.auxiliaries.length > 0 && (
            <div className="flex justify-between pt-1 border-t border-gray-800">
              <span className="text-gray-400">Auxiliares:</span>
              <span className="font-semibold text-indigo-300">
                {execution.auxiliaries.map((a) => a.auxiliaryName).join(', ')}
              </span>
            </div>
          )}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg transition-all"
          >
            <FiFileText className="w-4 h-4" /> Finalizar y Regresar
          </button>
        </div>
      </div>
    </div>
  );
};
