import React from 'react';
import { FiDownload } from 'react-icons/fi';
import { BaseModal } from '../../../../common/adapter/in/ui/BaseModal';
import {
  type TestExecutionRecord,
  type CheckpointExecutionResultRecord,
  type RegisterMappingInfo,
  getTestName,
  getRegisterDisplayAddress
} from '../../../domain/TestExecutionRecord';
import { ResultBadge } from './ResultBadge';

interface TestExecutionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: TestExecutionRecord | null;
  onExportPdf: (record: TestExecutionRecord) => void;
  isExportingPdf?: boolean;
  plcRegisterMap?: Record<string, RegisterMappingInfo>;
}

export const TestExecutionDetailModal: React.FC<TestExecutionDetailModalProps> = ({
  isOpen,
  onClose,
  record,
  onExportPdf,
  isExportingPdf = false,
  plcRegisterMap
}) => {
  if (!record) return null;

  const testName = getTestName(record);

  const getCheckpointOrder = (cp: CheckpointExecutionResultRecord, index: number) =>
    cp.sequenceOrder ?? cp.stepOrder ?? index + 1;

  const getCheckpointPrompt = (cp: CheckpointExecutionResultRecord) =>
    cp.checkpointPrompt || cp.checkpointTitle || 'Checkpoint';

  const getVariableName = (cp: CheckpointExecutionResultRecord) =>
    cp.plcName || cp.variableName || (cp.isPlcRequired ? 'PLC' : 'Manual');

  const getRegisterAddress = (cp: CheckpointExecutionResultRecord) => {
    const raw = cp.variableAddress || cp.plcRegisterAddress;
    return getRegisterDisplayAddress(raw, plcRegisterMap);
  };

  const getExpectedValue = (cp: CheckpointExecutionResultRecord) => {
    if (cp.targetValue1 && cp.targetValue2) return `${cp.targetValue1} - ${cp.targetValue2}`;
    return cp.targetValue1 || cp.expectedValue || 'N/A';
  };

  const getMeasuredValue = (cp: CheckpointExecutionResultRecord) =>
    cp.measuredValue || cp.actualReadValue || cp.userComment || 'N/A';

  const getStatus = (cp: CheckpointExecutionResultRecord) =>
    (cp.resultStatus || cp.status || 'N/A') as string;

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Detalle de Ejecución: ${testName}`}
      maxWidthClass="max-w-4xl"
    >
      <div className="p-6 space-y-6">
        {/* Header Summary Box */}
        <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Información General</p>
            <p className="text-sm text-slate-200 mt-1">
              <span className="font-semibold text-slate-400">Prueba:</span> <span className="font-bold text-white">{testName}</span>
            </p>
            <p className="text-sm text-slate-200 mt-1">
              <span className="font-semibold text-slate-400">ID Completo:</span> <span className="font-mono text-xs text-slate-300">{record.id}</span>
            </p>
            <p className="text-sm text-slate-200 mt-1">
              <span className="font-semibold text-slate-400">Operador:</span> {record.operatorName || 'Desconocido'}
            </p>
            <p className="text-sm text-slate-200 mt-1">
              <span className="font-semibold text-slate-400">Fecha:</span>{' '}
              {record.executionDate ? new Date(record.executionDate).toLocaleString('es-ES') : 'N/A'}
            </p>
            <p className="text-sm text-slate-200 mt-1">
              <span className="font-semibold text-slate-400">Duración:</span>{' '}
              {record.executionDurationSeconds ? `${record.executionDurationSeconds} segundos` : 'N/A'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Estado y Métricas</p>
            <div className="mt-2 flex items-center space-x-2">
              <span className="text-sm text-slate-400 font-semibold">Resultado Global:</span>
              <ResultBadge result={record.overallResult || record.status} />
            </div>
            <div className="mt-3 flex items-center space-x-4 text-sm text-slate-300">
              <div>
                <span className="text-emerald-400 font-bold">{record.passedCount}</span> Pasados
              </div>
              <div>
                <span className="text-rose-400 font-bold">{record.failedCount}</span> Fallados
              </div>
              <div>
                <span className="text-amber-400 font-bold">{record.skippedCount}</span> Omitidos
              </div>
              <div>
                <span className="text-slate-400 font-bold">{record.totalCheckpoints}</span> Total
              </div>
            </div>
            {record.isArchived && (
              <div className="mt-2 text-xs text-rose-400 font-semibold">
                * Este registro ha sido archivado ({record.archivedAt ? new Date(record.archivedAt).toLocaleDateString('es-ES') : 'Sí'})
              </div>
            )}
          </div>
        </div>

        {/* Checkpoint Results Table */}
        <div>
          <h3 className="text-base font-semibold text-slate-200 mb-3">Resultados por Checkpoint</h3>
          <div className="overflow-x-auto border border-slate-700/80 rounded-xl bg-slate-900/60">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/90 text-xs uppercase text-slate-400 font-semibold border-b border-slate-700/80">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Checkpoint</th>
                  <th className="px-4 py-3">Variable / PLC</th>
                  <th className="px-4 py-3">Dirección / Reg.</th>
                  <th className="px-4 py-3">Esperado</th>
                  <th className="px-4 py-3">Medido / Leído</th>
                  <th className="px-4 py-3 text-center">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {(!record.checkpointResults || record.checkpointResults.length === 0) ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-slate-500 italic">
                      No hay resultados de checkpoints detallados disponibles.
                    </td>
                  </tr>
                ) : (
                  record.checkpointResults.map((cp, idx) => (
                    <tr key={cp.id || idx} className="hover:bg-slate-800/50 transition">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{getCheckpointOrder(cp, idx)}</td>
                      <td className="px-4 py-3 font-medium text-slate-200">{getCheckpointPrompt(cp)}</td>
                      <td className="px-4 py-3 text-slate-300 font-mono text-xs">{getVariableName(cp)}</td>
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{getRegisterAddress(cp)}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-300">{getExpectedValue(cp)}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-200">{getMeasuredValue(cp)}</td>
                      <td className="px-4 py-3 text-center">
                        <ResultBadge result={getStatus(cp)} size="sm" />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
          >
            Cerrar
          </button>

          <button
            type="button"
            onClick={() => onExportPdf(record)}
            disabled={isExportingPdf}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg shadow transition"
          >
            <FiDownload className="w-4 h-4" />
            <span>{isExportingPdf ? 'Exportando...' : 'Exportar a PDF'}</span>
          </button>
        </div>
      </div>
    </BaseModal>
  );
};
