import React, { useEffect, useState } from 'react';
import type { TestDefinition } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import { useTestConfigManagement } from '../hooks/useTestConfigManagement';
import { FiArrowLeft, FiCpu, FiCheckCircle, FiClock, FiArchive } from 'react-icons/fi';

interface TestConfigDetailPageProps {
  testId: string;
  availablePlcs: Plc[];
  onBack: () => void;
}

export const TestConfigDetailPage: React.FC<TestConfigDetailPageProps> = ({
  testId,
  availablePlcs,
  onBack
}) => {
  const { getTestDetails, loading, error } = useTestConfigManagement();
  const [test, setTest] = useState<TestDefinition | null>(null);

  useEffect(() => {
    async function loadDetail() {
      try {
        const data = await getTestDetails(testId);
        setTest(data);
      } catch (err) {
        console.error('Error al cargar detalle del test:', err);
      }
    }
    loadDetail();
  }, [testId, getTestDetails]);

  if (loading) {
    return (
      <div className="p-12 text-center text-gray-500 dark:text-gray-400">
        Cargando detalles de la prueba...
      </div>
    );
  }

  if (error || !test) {
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <FiArrowLeft /> Volver al listado
        </button>
        <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
          {error || 'Test no encontrado'}
        </div>
      </div>
    );
  }

  const renderStandardSummary = (chk: { standardType?: string | null; targetValue1?: string | null; targetValue2?: string | null }) => {
    if (!chk.standardType) return null;
    switch (chk.standardType) {
      case 'STATE':
        return chk.targetValue1 === 'false' ? 'Estado: Falso (OFF)' : 'Estado: Verdadero (ON)';
      case 'EQUAL':
        return `Igual a ${chk.targetValue1}`;
      case 'GREATER_THAN':
        return `> ${chk.targetValue1}`;
      case 'LESS_THAN':
        return `< ${chk.targetValue1}`;
      case 'GREATER_OR_EQUAL':
        return `>= ${chk.targetValue1}`;
      case 'LESS_OR_EQUAL':
        return `<= ${chk.targetValue1}`;
      case 'BETWEEN':
        return `Rango [${chk.targetValue1} - ${chk.targetValue2}]`;
      default:
        return chk.standardType;
    }
  };

  const assignedPlcObjects = availablePlcs.filter((p) => p.id && test.assignedPlcIds.includes(p.id));

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
      >
        <FiArrowLeft /> Volver a la lista de tests
      </button>

      {/* Header Info */}
      <div className="bg-white/60 dark:bg-gray-900/60 p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/50 shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{test.name}</h1>
              <span className="px-2.5 py-0.5 text-xs rounded-full font-bold bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                Versión v{test.version}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {test.description || 'Sin descripción proporcionada.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {test.status === 'ACTIVE' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                <FiCheckCircle className="w-3.5 h-3.5" /> Activo
              </span>
            )}
            {test.status === 'DRAFT' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                <FiClock className="w-3.5 h-3.5" /> Borrador
              </span>
            )}
            {test.status === 'ARCHIVED' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                <FiArchive className="w-3.5 h-3.5" /> Archivado
              </span>
            )}
          </div>
        </div>

        {/* Assigned PLCs */}
        <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
          <h4 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 tracking-wider mb-2">
            PLCs Asignados ({assignedPlcObjects.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {assignedPlcObjects.length === 0 ? (
              <span className="text-xs text-gray-400">Ningún PLC asignado a este test.</span>
            ) : (
              assignedPlcObjects.map((plc) => (
                <span
                  key={plc.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs font-medium"
                >
                  <FiCpu className="w-3.5 h-3.5" />
                  {plc.name} ({plc.ipAddress})
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Checkpoints Section */}
      <div className="bg-white/60 dark:bg-gray-900/60 p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/50 shadow-sm space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Secuencia Ordenada de Checkpoints ({test.checkpoints ? test.checkpoints.length : 0})
        </h3>

        {!test.checkpoints || test.checkpoints.length === 0 ? (
          <p className="text-sm text-gray-500">No hay checkpoints registrados.</p>
        ) : (
          <div className="space-y-3">
            {test.checkpoints.map((chk) => {
              const plcObj = availablePlcs.find((p) => p.id === chk.mappedPlcId);
              const varObj = plcObj?.mappings.find((m) => m.id === chk.mappedPlcVariableId);

              return (
                <div
                  key={chk.id}
                  className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700/70 rounded-xl shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-bold text-sm flex items-center justify-center">
                      #{chk.sequenceOrder}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{chk.prompt}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        {chk.isPlcRequired ? (
                          <>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 font-medium">
                              PLC: {plcObj?.name || 'Asignado'} - Var: {varObj?.name || 'Var. consultada'} (Reg #{varObj?.registerNumber ?? 'N/A'})
                            </span>
                            {chk.standardType && (
                              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 font-medium">
                                Estándar: {renderStandardSummary(chk)}
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 font-medium">
                            Verificación Manual
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

