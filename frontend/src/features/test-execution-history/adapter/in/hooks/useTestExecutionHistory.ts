import { useState, useEffect, useMemo, useCallback } from 'react';
import { type TestExecutionRecord, type TestExecutionFilterOptions, type RegisterMappingInfo, getTestName } from '../../../domain/TestExecutionRecord';
import { GetTestExecutionsService } from '../../../application/service/GetTestExecutionsService';
import { GetTestExecutionByIdService } from '../../../application/service/GetTestExecutionByIdService';
import { ArchiveTestExecutionService } from '../../../application/service/ArchiveTestExecutionService';
import { ExportTestExecutionPdfService } from '../../../application/service/ExportTestExecutionPdfService';
import { testExecutionHistoryHttpAdapter } from '../../out/api/TestExecutionHistoryHttpAdapter';
import { jsPdfReportAdapter } from '../../out/pdf/JsPdfReportAdapter';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';
import { listPlcsService } from '../../../../plc-management/application/service/ListPlcsService';

const getTestExecutionsService = new GetTestExecutionsService(testExecutionHistoryHttpAdapter);
const getTestExecutionByIdService = new GetTestExecutionByIdService(testExecutionHistoryHttpAdapter);
const archiveTestExecutionService = new ArchiveTestExecutionService(testExecutionHistoryHttpAdapter);
const exportTestExecutionPdfService = new ExportTestExecutionPdfService(jsPdfReportAdapter);

export function useTestExecutionHistory() {
  const userRole = useAuthStore((state) => state.role);
  const normalizedRole = userRole?.toUpperCase() || '';
  const isAdmin = normalizedRole === 'ADMINISTRADOR' || normalizedRole === 'ADMINISTRATOR' || normalizedRole === 'ADMIN';

  const [records, setRecords] = useState<TestExecutionRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [plcRegisterMap, setPlcRegisterMap] = useState<Record<string, RegisterMappingInfo>>({});

  const [filters, setFilters] = useState<TestExecutionFilterOptions>({
    searchQuery: '',
    status: '',
    includeArchived: true, // Default to true or allow viewing all records
    dateFrom: '',
    dateTo: ''
  });

  const [selectedRecord, setSelectedRecord] = useState<TestExecutionRecord | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);

  const [recordToArchive, setRecordToArchive] = useState<TestExecutionRecord | null>(null);
  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState<boolean>(false);
  const [isArchiving, setIsArchiving] = useState<boolean>(false);

  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  useEffect(() => {
    const loadPlcsAndMappings = async () => {
      try {
        const plcs = await listPlcsService.listPlcs();
        const map: Record<string, RegisterMappingInfo> = {};
        for (const plc of plcs) {
          if (plc.mappings) {
            for (const m of plc.mappings) {
              if (m.id) {
                map[m.id] = {
                  registerNumber: m.registerNumber,
                  bitNumber: m.bitNumber,
                  name: m.name
                };
              }
            }
          }
        }
        setPlcRegisterMap(map);
      } catch {
        // Silently ignore if PLC mappings fail to load
      }
    };
    loadPlcsAndMappings();
  }, []);

  const loadExecutions = useCallback(async (includeArchived = true) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTestExecutionsService.execute(includeArchived);
      setRecords(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al cargar el historial de ejecuciones');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExecutions(filters.includeArchived);
  }, [filters.includeArchived, loadExecutions]);

  const handleFilterChange = (updated: Partial<TestExecutionFilterOptions>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleViewDetails = async (record: TestExecutionRecord) => {
    try {
      const detail = await getTestExecutionByIdService.execute(record.id);
      setSelectedRecord(detail);
    } catch {
      setSelectedRecord(record);
    }
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedRecord(null);
  };

  const handleOpenArchiveModal = (record: TestExecutionRecord) => {
    setRecordToArchive(record);
    setIsArchiveModalOpen(true);
  };

  const handleCloseArchiveModal = () => {
    setIsArchiveModalOpen(false);
    setRecordToArchive(null);
  };

  const handleConfirmArchive = async () => {
    if (!recordToArchive) return;
    setIsArchiving(true);
    try {
      await archiveTestExecutionService.execute(recordToArchive.id);
      setIsArchiveModalOpen(false);
      setRecordToArchive(null);
      await loadExecutions(filters.includeArchived);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al archivar la ejecución');
    } finally {
      setIsArchiving(false);
    }
  };

  const handleExportPdf = async (record: TestExecutionRecord) => {
    setIsExportingPdf(true);
    try {
      let fullRecord = record;
      if (!record.checkpointResults || record.checkpointResults.length === 0) {
        try {
          fullRecord = await getTestExecutionByIdService.execute(record.id);
        } catch {
          fullRecord = record;
        }
      }
      await exportTestExecutionPdfService.execute(fullRecord, plcRegisterMap);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al exportar el PDF');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const testName = getTestName(r).toLowerCase();
        const matchesId = r.id.toLowerCase().includes(query);
        const matchesOperator = (r.operatorName || '').toLowerCase().includes(query);
        const matchesTestDef = (r.testDefinitionId || '').toLowerCase().includes(query);
        const matchesTestName = testName.includes(query);
        if (!matchesId && !matchesOperator && !matchesTestDef && !matchesTestName) return false;
      }

      if (filters.status) {
        const statusMatch = r.overallResult === filters.status || r.status === filters.status;
        if (!statusMatch) return false;
      }

      if (filters.dateFrom) {
        const fromTime = new Date(filters.dateFrom).getTime();
        const execTime = new Date(r.executionDate || r.startedAt).getTime();
        if (execTime < fromTime) return false;
      }

      if (filters.dateTo) {
        const toTime = new Date(filters.dateTo).setHours(23, 59, 59, 999);
        const execTime = new Date(r.executionDate || r.startedAt).getTime();
        if (execTime > toTime) return false;
      }

      return true;
    });
  }, [records, filters]);

  return {
    isAdmin,
    records: filteredRecords,
    totalCount: records.length,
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
    isArchiving,
    handleOpenArchiveModal,
    handleCloseArchiveModal,
    handleConfirmArchive,
    handleExportPdf,
    isExportingPdf,
    refresh: () => loadExecutions(filters.includeArchived)
  };
}
