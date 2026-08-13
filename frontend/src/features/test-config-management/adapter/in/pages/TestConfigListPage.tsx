import React, { useState, useEffect, useCallback } from 'react';
import type { TestDefinition, CreateTestDefinitionDto, UpdateTestDefinitionDto } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import { useTestConfigManagement } from '../hooks/useTestConfigManagement';
import { listPlcsApiClient } from '../../../../plc-management/adapter/out/ListPlcsApiClient';
import { Page } from '../../../../layout/adapter/in/ui/Page';
import { DataTable, type ColumnDef } from '../../../../common/adapter/in/ui/DataTable';
import { ConfirmModal } from '../../../../common/adapter/in/ui/ConfirmModal';
import { TestConfigFormModal } from '../components/TestConfigFormModal';
import { TestConfigDetailPage } from './TestConfigDetailPage';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiEye, FiPower, FiArchive } from 'react-icons/fi';



export const TestConfigListPage: React.FC = () => {
  const { tests, loading, error, loadTests, getTestDetails, createTest, updateTest, deleteTest, updateTestStatus } = useTestConfigManagement();

  const [search, setSearch] = useState('');
  const [availablePlcs, setAvailablePlcs] = useState<Plc[]>([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingTest, setEditingTest] = useState<TestDefinition | null>(null);
  const [deletingTest, setDeletingTest] = useState<TestDefinition | null>(null);
  const [archivingTest, setArchivingTest] = useState<TestDefinition | null>(null);
  const [viewingTestId, setViewingTestId] = useState<string | null>(null);

  const fetchPlcs = useCallback(async () => {
    try {
      const plcs = await listPlcsApiClient.listPlcs();
      setAvailablePlcs(plcs);
    } catch (err) {
      console.error('Error al cargar PLCs:', err);
    }
  }, []);

  useEffect(() => {
    loadTests(search);
    fetchPlcs();
  }, [loadTests, fetchPlcs, search]);

  const handleToggleStatus = async (test: TestDefinition) => {
    const nextStatus = test.status === 'ACTIVE' ? 'DRAFT' : 'ACTIVE';
    await updateTestStatus(test.id, nextStatus);
    await loadTests(search);
  };


  const handleOpenCreateModal = () => {
    setEditingTest(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = async (test: TestDefinition) => {
    try {
      const fullTest = await getTestDetails(test.id);
      setEditingTest(fullTest);
    } catch {
      setEditingTest(test);
    }
    setIsFormModalOpen(true);
  };

  const handleSaveForm = async (dto: CreateTestDefinitionDto | UpdateTestDefinitionDto) => {
    if (editingTest) {
      await updateTest(editingTest.id, dto as UpdateTestDefinitionDto);
    } else {
      await createTest(dto as CreateTestDefinitionDto);
    }
    await loadTests(search);
  };

  const handleConfirmDelete = async () => {
    if (deletingTest) {
      await deleteTest(deletingTest.id);
      setDeletingTest(null);
      await loadTests(search);
    }
  };

  const handleConfirmArchive = async () => {
    if (archivingTest) {
      await updateTestStatus(archivingTest.id, 'ARCHIVED');
      setArchivingTest(null);
      await loadTests(search);
    }
  };


  if (viewingTestId) {
    return (
      <TestConfigDetailPage
        testId={viewingTestId}
        availablePlcs={availablePlcs}
        onBack={() => setViewingTestId(null)}
      />
    );
  }

  const columns: ColumnDef<TestDefinition>[] = [
    {
      header: 'Nombre del Test',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span>
          <span className="px-2 py-0.5 text-xs rounded-full font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
            v{row.version}
          </span>
        </div>
      )
    },
    {
      header: 'Descripción',
      cell: (row) => (
        <span className="text-gray-600 dark:text-gray-400 text-xs line-clamp-1">
          {row.description || 'Sin descripción'}
        </span>
      )
    },
    {
      header: 'PLCs Asignados',
      cell: (row) => {
        const count = row.assignedPlcIds ? row.assignedPlcIds.length : 0;
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {count === 0 ? 'Sin PLCs' : `${count} PLC(s)`}
          </span>
        );
      }
    },
    {
      header: 'Checkpoints',
      cell: (row) => {
        const count = row.checkpointCount ?? (row.checkpoints ? row.checkpoints.length : 0);
        return (
          <span className="font-medium text-gray-700 dark:text-gray-300">
            {count} pregunta(s)
          </span>
        );
      }
    },
    {
      header: 'Estado',
      cell: (row) => {
        const dotColor =
          row.status === 'ACTIVE'
            ? 'bg-emerald-500'
            : row.status === 'DRAFT'
            ? 'bg-amber-500'
            : 'bg-gray-500';
        const label =
          row.status === 'ACTIVE'
            ? 'Activo'
            : row.status === 'DRAFT'
            ? 'Borrador'
            : 'Archivado';
        return (
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${dotColor}`}></div>
            <span>{label}</span>
          </div>
        );
      }
    },
    {
      header: 'Acciones',
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleToggleStatus(row)}
            className={`p-1.5 rounded-lg transition-colors ${
              row.status === 'ACTIVE'
                ? 'text-emerald-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30'
                : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30'
            }`}
            title={
              row.status === 'ACTIVE'
                ? 'Desactivar test (pasar a borrador)'
                : row.status === 'ARCHIVED'
                ? 'Reactivar test (pasar a activo)'
                : 'Activar test'
            }
          >
            <FiPower size={18} />
          </button>
          {row.status !== 'ARCHIVED' && (
            <button
              onClick={() => setArchivingTest(row)}
              className="p-1.5 text-gray-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-lg transition-colors"
              title="Archivar test"
            >
              <FiArchive size={18} />
            </button>
          )}

          <button
            onClick={() => setViewingTestId(row.id)}
            className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="Ver detalles"
          >
            <FiEye size={18} />
          </button>
          <button
            onClick={() => handleOpenEditModal(row)}
            className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="Editar test"
          >
            <FiEdit2 size={18} />
          </button>
          <button
            onClick={() => setDeletingTest(row)}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            title="Eliminar test"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      )
    }
  ];

  return (
    <Page
      title="Configuración de Tests"
      description="Administra las plantillas de pruebas, asignación de PLCs y checkpoints ordenados para operadores."
      action={{
        icon: <FiPlus />,
        label: "Crear nuevo test",
        onClick: handleOpenCreateModal
      }}
    >
      {/* Search Bar */}
      <div className="mb-4 flex items-center gap-3 bg-white/60 dark:bg-gray-900/60 p-3 rounded-xl border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md">
        <FiSearch className="w-5 h-5 text-gray-400 ml-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar test por nombre..."
          className="w-full bg-transparent text-sm text-gray-900 dark:text-white outline-none placeholder-gray-400"
        />
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-800 text-sm">
          {error}
        </div>
      )}

      {/* Main Page Data Table Reusing Global Component */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 dark:text-gray-400">
            Cargando pruebas configuradas...
          </div>
        ) : (
          <DataTable
            data={tests}
            columns={columns}
            keyExtractor={(row) => row.id}
          />
        )}
      </div>

      {/* Form Modal */}
      <TestConfigFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSave={handleSaveForm}
        initialData={editingTest}
        availablePlcs={availablePlcs}
      />

      {/* Confirmation Modal for Delete */}
      <ConfirmModal
        isOpen={!!deletingTest}
        onCancel={() => setDeletingTest(null)}
        onConfirm={handleConfirmDelete}
        title="Eliminar Configuración de Test"
        message={
          deletingTest?.hasExecutionHistory
            ? `El test "${deletingTest?.name}" tiene registros de ejecución previos. Se archivará de forma segura sin perder datos auditables.`
            : `¿Está seguro de eliminar el test "${deletingTest?.name}"? Esta acción no se puede deshacer.`
        }
      />

      {/* Confirmation Modal for Archive */}
      <ConfirmModal
        isOpen={!!archivingTest}
        onCancel={() => setArchivingTest(null)}
        onConfirm={handleConfirmArchive}
        title="Archivar Configuración de Test"
        message={`¿Está seguro de archivar la configuración de test "${archivingTest?.name}"? Pasará a estar archivada y no estará disponible para nuevas ejecuciones.`}
      />
    </Page>
  );
};

