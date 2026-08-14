import React from 'react';
import { Page } from '../../../../layout/adapter/in/ui/Page';
import { ConfirmModal } from '../../../../common/adapter/in/ui/ConfirmModal';
import { TestExecutionFilterBar } from '../components/TestExecutionFilterBar';
import { TestExecutionHistoryTable } from '../components/TestExecutionHistoryTable';
import { TestExecutionDetailModal } from '../components/TestExecutionDetailModal';
import { useTestExecutionHistory } from '../hooks/useTestExecutionHistory';

export const TestExecutionHistoryPage: React.FC = () => {
  const {
    isAdmin,
    records,
    loading,
    error,
    plcRegisterMap,
    filters,
    handleFilterChange,
    selectedRecord,
    isDetailModalOpen,
    handleViewDetails,
    handleCloseDetailModal,
    recordToArchive,
    isArchiveModalOpen,
    handleOpenArchiveModal,
    handleCloseArchiveModal,
    handleConfirmArchive,
    handleExportPdf,
    isExportingPdf
  } = useTestExecutionHistory();

  return (
    <Page
      title="Historial de Ejecuciones de Test"
      description="Consulta, audita y exporta reportes de pruebas ejecutadas"
      variant="red-fade"
    >
      {error && (
        <div className="mb-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex justify-between items-center">
          <span>{error}</span>
        </div>
      )}

      {/* Filter Bar */}
      <TestExecutionFilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        isAdmin={isAdmin}
      />

      {/* History Data Table */}
      <TestExecutionHistoryTable
        records={records}
        loading={loading}
        onViewDetails={handleViewDetails}
        onExportPdf={handleExportPdf}
        onArchive={handleOpenArchiveModal}
        isAdmin={isAdmin}
      />

      {/* Detail Modal */}
      <TestExecutionDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleCloseDetailModal}
        record={selectedRecord}
        onExportPdf={handleExportPdf}
        isExportingPdf={isExportingPdf}
        plcRegisterMap={plcRegisterMap}
      />

      {/* Archive Confirmation Modal */}
      <ConfirmModal
        isOpen={isArchiveModalOpen}
        title="Archivar Ejecución de Test"
        message={`¿Estás seguro de que deseas archivar la ejecución ${recordToArchive?.id.substring(0, 8)}...? El registro no se eliminará y continuará disponible para auditorías.`}
        onConfirm={handleConfirmArchive}
        onCancel={handleCloseArchiveModal}
      />
    </Page>
  );
};
