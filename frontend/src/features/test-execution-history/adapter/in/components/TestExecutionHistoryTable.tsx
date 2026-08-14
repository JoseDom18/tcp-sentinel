import React from 'react';
import { FiEye, FiDownload, FiArchive } from 'react-icons/fi';
import { DataTable, type ColumnDef } from '../../../../common/adapter/in/ui/DataTable';
import { type TestExecutionRecord, getTestName } from '../../../domain/TestExecutionRecord';
import { ResultBadge } from './ResultBadge';

interface TestExecutionHistoryTableProps {
  records: TestExecutionRecord[];
  onViewDetails: (record: TestExecutionRecord) => void;
  onExportPdf: (record: TestExecutionRecord) => void;
  onArchive: (record: TestExecutionRecord) => void;
  isAdmin?: boolean;
  loading?: boolean;
}

export const TestExecutionHistoryTable: React.FC<TestExecutionHistoryTableProps> = ({
  records,
  onViewDetails,
  onExportPdf,
  onArchive,
  isAdmin,
  loading = false
}) => {
  const columns: ColumnDef<TestExecutionRecord>[] = [
    {
      header: 'Nombre de la Prueba',
      cell: (row) => (
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-100 text-sm">{getTestName(row)}</span>
            {row.isArchived && (
              <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                Archivado
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] text-slate-400">ID: {row.id.substring(0, 8)}...</span>
        </div>
      )
    },
    {
      header: 'Fecha / Hora',
      cell: (row) => (
        <span className="text-slate-300 text-xs">
          {row.executionDate ? new Date(row.executionDate).toLocaleString('es-ES') : 'N/A'}
        </span>
      )
    },
    {
      header: 'Operador',
      cell: (row) => <span className="font-medium text-slate-200">{row.operatorName || 'Desconocido'}</span>
    },
    {
      header: 'Resultado',
      cell: (row) => <ResultBadge result={row.overallResult || row.status} />
    },
    {
      header: 'Checkpoints',
      cell: (row) => (
        <div className="text-xs">
          <span className="text-emerald-400 font-semibold">{row.passedCount}</span>
          <span className="text-slate-400"> / {row.totalCheckpoints}</span>
        </div>
      )
    },
    {
      header: 'Duración',
      cell: (row) => (
        <span className="text-xs text-slate-300">
          {row.executionDurationSeconds !== null && row.executionDurationSeconds !== undefined
            ? `${row.executionDurationSeconds}s`
            : 'N/A'}
        </span>
      )
    },
    {
      header: 'Acciones',
      cell: (row) => (
        <div className="flex items-center space-x-2">
          {/* Ver Detalles */}
          <button
            type="button"
            onClick={() => onViewDetails(row)}
            title="Ver Detalles"
            className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition cursor-pointer"
          >
            <FiEye className="w-4 h-4" />
          </button>

          {/* Exportar PDF */}
          <button
            type="button"
            onClick={() => onExportPdf(row)}
            title="Exportar PDF"
            className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition cursor-pointer"
          >
            <FiDownload className="w-4 h-4" />
          </button>

          {/* Archivar Registro (para registros no archivados) */}
          { isAdmin && !row.isArchived && (
            <button
              type="button"
              onClick={() => onArchive(row)}
              title={isAdmin ? "Archivar Registro (Administrador)" : "Archivar Registro"}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition cursor-pointer"
            >
              <FiArchive className="w-4 h-4" />
            </button>
          )}
        </div>
      )
    }
  ];

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 bg-slate-900/50 rounded-xl border border-slate-800 animate-pulse">
        Cargando historial de ejecuciones...
      </div>
    );
  }

  return (
    <DataTable
      data={records}
      columns={columns}
      keyExtractor={(row) => row.id}
    />
  );
};
